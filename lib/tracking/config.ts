/**
 * The click-tracking setting.
 *
 * Tracking is OFF unless it is switched on explicitly, and a visitor can always
 * switch it back off for themselves from the footer control.
 *
 * Environment variables (set them in `.env.local` or in the Vercel project):
 *
 *   NEXT_PUBLIC_CLICK_TRACKING=on     master switch; anything other than
 *                                     "on"/"true"/"1" leaves tracking off
 *   NEXT_PUBLIC_CLICK_TRACKING_SAMPLE=1
 *                                     fraction of visitors recorded, 0..1
 *   CLICK_TRACKING_KEY=<secret>       key required to open /insights
 *   CLICK_TRACKING_MAX=5000           how many recent clicks to keep
 *   CLICK_TRACKING_FILE=./.clicks.json
 *                                     optional path to persist clicks to disk
 */

function flag(value: string | undefined): boolean {
  if (!value) return false;
  const v = value.trim().toLowerCase();
  return v === "on" || v === "true" || v === "1" || v === "yes";
}

/** Read on both server and client - must reference process.env statically. */
export const trackingEnabled = flag(process.env.NEXT_PUBLIC_CLICK_TRACKING);

/** Fraction of visitors recorded. 1 = everyone, 0.25 = a quarter of sessions. */
export const trackingSampleRate = (() => {
  const raw = Number(process.env.NEXT_PUBLIC_CLICK_TRACKING_SAMPLE);
  if (!Number.isFinite(raw)) return 1;
  return Math.min(1, Math.max(0, raw));
})();

/** localStorage key holding a visitor's own opt-out. */
export const OPT_OUT_KEY = "clicktracking:opt-out";

/** Endpoint the browser beacons batches of clicks to. */
export const INGEST_PATH = "/api/track/click";

/* ------------------------------------------------------------------ */
/* server-only settings (never bundled into the client)                */
/* ------------------------------------------------------------------ */

/** Key that must be presented as ?key=... to read /insights. */
export function dashboardKey(): string | null {
  const key = process.env.CLICK_TRACKING_KEY?.trim();
  return key ? key : null;
}

/** Size of the retained ring buffer of clicks. */
export function maxStoredClicks(): number {
  const raw = Number(process.env.CLICK_TRACKING_MAX);
  if (!Number.isFinite(raw) || raw <= 0) return 5000;
  return Math.min(50_000, Math.floor(raw));
}

/** Optional JSON file the store mirrors itself to, so data survives restarts. */
export function persistFile(): string | null {
  const file = process.env.CLICK_TRACKING_FILE?.trim();
  return file ? file : null;
}
