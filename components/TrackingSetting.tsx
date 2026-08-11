"use client";

import { useEffect, useState } from "react";
import { OPT_OUT_KEY, trackingEnabled } from "@/lib/tracking/config";

/**
 * The visitor-facing half of the click-tracking setting: a footer control that
 * says what is being recorded and lets anyone switch it off for themselves.
 * Renders nothing at all when tracking is switched off site-wide.
 */
export function TrackingSetting() {
  // start as null so server and first client render agree, then read storage
  const [optedOut, setOptedOut] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      setOptedOut(window.localStorage.getItem(OPT_OUT_KEY) === "1");
    } catch {
      setOptedOut(false);
    }
  }, []);

  if (!trackingEnabled || optedOut === null) return null;

  const toggle = () => {
    const next = !optedOut;
    try {
      if (next) window.localStorage.setItem(OPT_OUT_KEY, "1");
      else window.localStorage.removeItem(OPT_OUT_KEY);
    } catch {
      // private-browsing modes can refuse storage; keep the UI honest anyway
    }
    setOptedOut(next);
  };

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="label">
        Click analytics {optedOut ? "off" : "on"} for this browser
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!optedOut}
        className="label border border-rule px-2 py-0.5 text-ink2 transition-colors hover:border-ink hover:text-ink"
      >
        {optedOut ? "Turn on" : "Turn off"}
      </button>
    </div>
  );
}
