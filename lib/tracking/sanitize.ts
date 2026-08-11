import type { ClickPayload } from "./types";

/**
 * Validation for the ingest endpoint. Anything posted to a public endpoint is
 * untrusted, so every field is length-capped and type-checked here, and
 * anything that does not fit the shape is dropped rather than repaired.
 */

/** Most clicks a single beacon may carry. */
export const MAX_BATCH = 40;

const MAX_STRING = 200;

function str(value: unknown, max = MAX_STRING): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed.length > 0 ? trimmed : null;
}

function num(value: unknown, min: number, max: number): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  if (value < min || value > max) return null;
  return value;
}

/** Round coordinates to 3 decimals - plenty for a heatmap, less precise data kept. */
function coord(value: unknown): number | null {
  const n = num(value, 0, 1);
  return n === null ? null : Math.round(n * 1000) / 1000;
}

/** Returns a clean payload, or null if the input is not usable. */
export function parseClick(input: unknown): ClickPayload | null {
  if (typeof input !== "object" || input === null) return null;
  const raw = input as Record<string, unknown>;

  const ts = num(raw.ts, 0, Number.MAX_SAFE_INTEGER);
  const sid = str(raw.sid, 40);
  const path = str(raw.path, 120);
  const target = str(raw.target, 80);
  const nx = coord(raw.nx);
  const ny = coord(raw.ny);

  if (ts === null || !sid || !path || !target || nx === null || ny === null) {
    return null;
  }

  return {
    ts,
    sid,
    path,
    target,
    nx,
    ny,
    section: str(raw.section, 60),
    label: str(raw.label, 80) ?? "",
    href: str(raw.href, 200),
    vw: num(raw.vw, 0, 20_000) ?? 0,
    vh: num(raw.vh, 0, 20_000) ?? 0,
    referrer: str(raw.referrer, 120),
  };
}

/** Validates a posted batch, capping how much a single request may add. */
export function parseBatch(body: unknown): ClickPayload[] {
  const list = Array.isArray(body)
    ? body
    : typeof body === "object" && body !== null
      ? (body as { clicks?: unknown }).clicks
      : null;

  if (!Array.isArray(list)) return [];

  const clicks: ClickPayload[] = [];
  for (const item of list.slice(0, MAX_BATCH)) {
    const click = parseClick(item);
    if (click) clicks.push(click);
  }
  return clicks;
}
