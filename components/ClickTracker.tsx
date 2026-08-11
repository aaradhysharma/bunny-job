"use client";

import { useEffect } from "react";
import {
  INGEST_PATH,
  OPT_OUT_KEY,
  trackingEnabled,
  trackingSampleRate,
} from "@/lib/tracking/config";
import type { ClickPayload } from "@/lib/tracking/types";

/**
 * Records where visitors click, and beacons batches to /api/track/click.
 *
 * It stays silent unless NEXT_PUBLIC_CLICK_TRACKING is on, and it holds back
 * for anyone sending Do Not Track / Global Privacy Control or who has opted out
 * from the footer control. Nothing is written to cookies and no free-typed text
 * is read - only the label of whatever was clicked.
 */

const FLUSH_INTERVAL_MS = 5000;
const MAX_QUEUE = 20;
const SAMPLE_KEY = "clicktracking:sampled";
const SESSION_KEY = "clicktracking:sid";

function optedOut(): boolean {
  try {
    return window.localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

/** Honour browser-level privacy signals without asking the visitor twice. */
function privacySignal(): boolean {
  const nav = window.navigator as Navigator & {
    globalPrivacyControl?: boolean;
    msDoNotTrack?: string;
  };
  return (
    nav.doNotTrack === "1" ||
    nav.msDoNotTrack === "1" ||
    nav.globalPrivacyControl === true
  );
}

/** Random per-tab id; it is not persisted beyond the tab session. */
function sessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const sid = Math.random().toString(36).slice(2, 10);
    window.sessionStorage.setItem(SESSION_KEY, sid);
    return sid;
  } catch {
    return "nostore";
  }
}

/** Decide once per tab whether this session is in the sample. */
function inSample(): boolean {
  if (trackingSampleRate >= 1) return true;
  if (trackingSampleRate <= 0) return false;
  try {
    const stored = window.sessionStorage.getItem(SAMPLE_KEY);
    if (stored) return stored === "1";
    const picked = Math.random() < trackingSampleRate;
    window.sessionStorage.setItem(SAMPLE_KEY, picked ? "1" : "0");
    return picked;
  } catch {
    return Math.random() < trackingSampleRate;
  }
}

/** Nearest identifiable region of the page, e.g. "matrix" or "record". */
function sectionOf(el: Element): string | null {
  const named = el.closest<HTMLElement>("[data-track-section]");
  if (named?.dataset.trackSection) return named.dataset.trackSection;

  const section = el.closest<HTMLElement>(
    "section[id], header[id], footer[id], main[id], [id]",
  );
  return section?.id || (el.closest("footer") ? "footer" : null);
}

/** Short, readable description of the element: "a.link-underline", "button#send". */
function describe(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (el.id) return `${tag}#${el.id}`;
  const cls = typeof el.className === "string" ? el.className.trim() : "";
  const first = cls.split(/\s+/).filter(Boolean)[0];
  return first ? `${tag}.${first}` : tag;
}

/**
 * Visible text of the clicked element. Only leaves and interactive elements get
 * a label - reading the text of a whole container would concatenate the section
 * into an unreadable string, so those fall back to the element description.
 */
function labelOf(el: Element): string {
  const aria = el.getAttribute("aria-label");
  if (aria) return aria.replace(/\s+/g, " ").trim().slice(0, 80);

  const interactive = el.matches("a, button, summary, [role='button']");
  if (!interactive && el.childElementCount > 0) return "";

  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  return text.length > 80 ? `${text.slice(0, 79)}…` : text;
}

export function ClickTracker() {
  useEffect(() => {
    if (!trackingEnabled) return;
    if (privacySignal() || optedOut() || !inSample()) return;

    const sid = sessionId();
    const referrer = (() => {
      try {
        return document.referrer ? new URL(document.referrer).host : null;
      } catch {
        return null;
      }
    })();

    let queue: ClickPayload[] = [];

    const send = (useBeacon: boolean) => {
      if (queue.length === 0) return;
      const batch = queue;
      queue = [];
      const body = JSON.stringify({ clicks: batch });

      // sendBeacon survives the page being closed or navigated away from
      if (useBeacon && typeof navigator.sendBeacon === "function") {
        const ok = navigator.sendBeacon(
          INGEST_PATH,
          new Blob([body], { type: "application/json" }),
        );
        if (ok) return;
      }

      void fetch(INGEST_PATH, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {
        // analytics must never surface an error to the visitor
      });
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      // a late opt-out should take effect without a reload
      if (optedOut()) {
        queue = [];
        return;
      }

      // the element a person means to click is the interactive ancestor
      const el =
        target.closest("a, button, summary, [role='button'], [data-track]") ??
        target;

      const doc = document.documentElement;
      const pageW = Math.max(doc.scrollWidth, 1);
      const pageH = Math.max(doc.scrollHeight, 1);
      const anchor = el instanceof HTMLAnchorElement ? el : null;

      queue.push({
        ts: Date.now(),
        sid,
        path: window.location.pathname,
        section: sectionOf(el),
        target: describe(el),
        label: labelOf(el),
        href: anchor?.getAttribute("href") ?? null,
        nx: Math.min(1, Math.max(0, event.pageX / pageW)),
        ny: Math.min(1, Math.max(0, event.pageY / pageH)),
        vw: window.innerWidth,
        vh: window.innerHeight,
        referrer,
      });

      // a click on a link may unload the page, so flush it straight away
      if (queue.length >= MAX_QUEUE || anchor) send(true);
    };

    const onHide = () => {
      if (document.visibilityState === "hidden") send(true);
    };

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("visibilitychange", onHide);
    const timer = window.setInterval(() => send(false), FLUSH_INTERVAL_MS);

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("visibilitychange", onHide);
      window.clearInterval(timer);
      send(true);
    };
  }, []);

  return null;
}
