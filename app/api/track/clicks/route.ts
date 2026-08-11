import { NextResponse } from "next/server";
import { dashboardKey } from "@/lib/tracking/config";
import { clearClicks, readClicks } from "@/lib/tracking/store";

/**
 * Read side of the tracker: the raw records as JSON, for exporting into a
 * spreadsheet or a durable store. Same key as the /insights report.
 *
 *   GET    /api/track/clicks?key=…   most recent clicks first
 *   DELETE /api/track/clicks?key=…   drop everything retained
 */

export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const key = dashboardKey();
  if (!key) return process.env.NODE_ENV !== "production";
  const supplied =
    new URL(request.url).searchParams.get("key") ??
    request.headers.get("x-tracking-key");
  return supplied === key;
}

export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const clicks = readClicks();
  return NextResponse.json({ ok: true, count: clicks.length, clicks });
}

export async function DELETE(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  clearClicks();
  return NextResponse.json({ ok: true, cleared: true });
}
