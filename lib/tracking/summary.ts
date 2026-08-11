import type { ClickRecord } from "./types";

/** Aggregations behind the /insights report. Pure functions over the records. */

export type Tally = { key: string; count: number; share: number };

function tally(
  clicks: ClickRecord[],
  pick: (click: ClickRecord) => string | null,
  limit = 10,
): Tally[] {
  const counts = new Map<string, number>();
  for (const click of clicks) {
    const key = pick(click);
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
  return [...counts.entries()]
    .map(([key, count]) => ({
      key,
      count,
      share: total > 0 ? count / total : 0,
    }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .slice(0, limit);
}

/** Which region of the page is drawing clicks. */
export const bySection = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => c.section ?? "(unsectioned)");

/** Which specific things get clicked, by their visible label. */
export const byElement = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => c.label || c.target, 12);

/** Where clicks lead - the outbound and mailto intent. */
export const byLink = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => c.href);

/** Where in the world the clicks came from. */
export const byPlace = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => {
    if (!c.country) return "(unknown)";
    const local = [c.city, c.region].filter(Boolean).join(", ");
    return local ? `${c.country} - ${local}` : c.country;
  });

/** What sent them here. */
export const byReferrer = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => c.referrer ?? "(direct)");

/** Rough device split, from the viewport width at click time. */
export const byDevice = (clicks: ClickRecord[]) =>
  tally(clicks, (c) => {
    if (!c.vw) return "(unknown)";
    if (c.vw < 640) return "Phone (<640px)";
    if (c.vw < 1024) return "Tablet (640-1023px)";
    return "Desktop (1024px+)";
  });

/** Distinct pages that were clicked on. */
export const byPath = (clicks: ClickRecord[]) => tally(clicks, (c) => c.path, 20);

export type Overview = {
  clicks: number;
  sessions: number;
  places: number;
  first: number | null;
  last: number | null;
};

export function overview(clicks: ClickRecord[]): Overview {
  const times = clicks.map((c) => c.ts);
  return {
    clicks: clicks.length,
    sessions: new Set(clicks.map((c) => c.sid)).size,
    places: new Set(
      clicks.map((c) => c.country).filter((c): c is string => Boolean(c)),
    ).size,
    first: times.length ? Math.min(...times) : null,
    last: times.length ? Math.max(...times) : null,
  };
}
