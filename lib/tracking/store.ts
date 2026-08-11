import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { maxStoredClicks, persistFile } from "./config";
import type { ClickRecord } from "./types";

/**
 * Server-side store of recent clicks: a bounded ring buffer held in memory,
 * optionally mirrored to a JSON file.
 *
 * Scope, so nobody is surprised later: memory is per server instance. On a
 * long-running host (`next start`, a container) that is the whole site and the
 * buffer just works. On serverless/edge deploys such as Vercel, each function
 * instance keeps its own buffer and loses it when the instance is recycled, so
 * /insights shows a partial, recent picture rather than a durable log. Set
 * CLICK_TRACKING_FILE on a host with a writable disk to persist, or swap the
 * two functions below for a real store (Vercel KV, Redis, Postgres) - the rest
 * of the feature only talks to `recordClicks` and `readClicks`.
 */

type Buffer = { clicks: ClickRecord[]; loaded: boolean };

// keep the buffer on globalThis so dev-mode hot reloads do not wipe it
const globalStore = globalThis as typeof globalThis & {
  __clickBuffer?: Buffer;
};

function buffer(): Buffer {
  if (!globalStore.__clickBuffer) {
    globalStore.__clickBuffer = { clicks: [], loaded: false };
  }
  const buf = globalStore.__clickBuffer;
  if (!buf.loaded) {
    buf.loaded = true;
    buf.clicks = loadFromDisk();
  }
  return buf;
}

function filePath(): string | null {
  const file = persistFile();
  // the ignore comment keeps the bundler from tracing the whole project as a
  // dependency of this runtime-only path lookup
  return file ? resolve(/* turbopackIgnore: true */ process.cwd(), file) : null;
}

function loadFromDisk(): ClickRecord[] {
  const path = filePath();
  if (!path || !existsSync(path)) return [];
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8"));
    return Array.isArray(parsed) ? (parsed as ClickRecord[]) : [];
  } catch {
    // a corrupt or half-written file must never take the site down
    return [];
  }
}

function saveToDisk(clicks: ClickRecord[]): void {
  const path = filePath();
  if (!path) return;
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify(clicks), "utf8");
  } catch {
    // persistence is best effort; losing it must not fail the request
  }
}

/** Append clicks, trimming to the retention limit. Returns the stored count. */
export function recordClicks(records: ClickRecord[]): number {
  if (records.length === 0) return 0;
  const buf = buffer();
  const limit = maxStoredClicks();
  buf.clicks.push(...records);
  if (buf.clicks.length > limit) {
    buf.clicks = buf.clicks.slice(buf.clicks.length - limit);
  }
  saveToDisk(buf.clicks);
  return records.length;
}

/** Most recent clicks first. */
export function readClicks(): ClickRecord[] {
  return [...buffer().clicks].sort((a, b) => b.ts - a.ts);
}

/** Drop everything currently retained. */
export function clearClicks(): void {
  const buf = buffer();
  buf.clicks = [];
  saveToDisk(buf.clicks);
}
