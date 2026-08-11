import { NextResponse } from "next/server";
import { trackingEnabled } from "@/lib/tracking/config";
import { parseBatch } from "@/lib/tracking/sanitize";
import { recordClicks } from "@/lib/tracking/store";
import type { ClickRecord } from "@/lib/tracking/types";

/**
 * Ingest endpoint for click beacons.
 *
 * The browser sends where on the page the click landed; the edge headers tell
 * us roughly where in the world it came from. The visitor's IP address is read
 * only through those already-derived geo headers and is never stored.
 */

export const dynamic = "force-dynamic";

/** Vercel and Cloudflare both put coarse geo on the request headers. */
function geoFrom(headers: Headers) {
  const get = (name: string) => {
    const value = headers.get(name);
    if (!value) return null;
    try {
      // Vercel percent-encodes city/region names ("San%20Francisco")
      return decodeURIComponent(value).trim().slice(0, 80) || null;
    } catch {
      return value.trim().slice(0, 80) || null;
    }
  };

  return {
    country: get("x-vercel-ip-country") ?? get("cf-ipcountry"),
    region: get("x-vercel-ip-country-region") ?? get("cf-region-code"),
    city: get("x-vercel-ip-city") ?? get("cf-ipcity"),
  };
}

export async function POST(request: Request) {
  if (!trackingEnabled) {
    // setting is off: accept and discard, so a stale tab cannot log anything
    return NextResponse.json({ ok: true, stored: 0, tracking: "off" });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  const clicks = parseBatch(body);
  if (clicks.length === 0) {
    return NextResponse.json({ ok: true, stored: 0 });
  }

  const geo = geoFrom(request.headers);
  const receivedAt = Date.now();
  const records: ClickRecord[] = clicks.map((click) => ({
    ...click,
    receivedAt,
    ...geo,
  }));

  const stored = recordClicks(records);
  return NextResponse.json({ ok: true, stored });
}
