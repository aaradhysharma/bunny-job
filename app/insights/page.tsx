import type { Metadata } from "next";
import { ClickMap } from "@/components/insights/ClickMap";
import { TallyTable } from "@/components/insights/TallyTable";
import {
  dashboardKey,
  maxStoredClicks,
  trackingEnabled,
  trackingSampleRate,
} from "@/lib/tracking/config";
import { readClicks } from "@/lib/tracking/store";
import {
  byDevice,
  byElement,
  byLink,
  byPath,
  byPlace,
  byReferrer,
  bySection,
  overview,
} from "@/lib/tracking/summary";

/**
 * The owner-facing half of the setting: where visitors clicked, on the page and
 * on the map. Gated behind CLICK_TRACKING_KEY and never indexed.
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Click insights",
  robots: { index: false, follow: false },
};

function when(ts: number | null): string {
  if (!ts) return "-";
  return new Date(ts).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const key = dashboardKey();
  const supplied = typeof params.key === "string" ? params.key : "";

  // in production a key is required; in dev it is optional so it stays easy to open
  if (key ? supplied !== key : process.env.NODE_ENV === "production") {
    return (
      <main className="mx-auto max-w-xl px-5 py-24">
        <p className="label">Restricted</p>
        <h1 className="mt-3 font-display text-3xl text-ink">Click insights</h1>
        <p className="mt-4 text-ink2">
          This report is private. Open it with the access key appended to the
          URL, for example <code className="font-mono text-sm">/insights?key=…</code>.
        </p>
        {!key && (
          <p className="mt-4 text-sm text-faint">
            No key is configured yet. Set{" "}
            <code className="font-mono">CLICK_TRACKING_KEY</code> in the
            environment to open this report in production.
          </p>
        )}
      </main>
    );
  }

  const all = readClicks();
  const pathFilter = typeof params.path === "string" ? params.path : null;
  const clicks = pathFilter ? all.filter((c) => c.path === pathFilter) : all;
  const stats = overview(clicks);
  const keyQuery = supplied ? `key=${encodeURIComponent(supplied)}` : "";
  const link = (path: string | null) =>
    `/insights?${[keyQuery, path ? `path=${encodeURIComponent(path)}` : ""]
      .filter(Boolean)
      .join("&")}`;

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <header className="border-b border-ink pb-4">
        <p className="label">Instrumentation record</p>
        <h1 className="mt-2 font-display text-4xl font-light tracking-tight text-ink">
          Where visitors <span className="font-semibold italic">click</span>
        </h1>
        <p className="mt-3 max-w-2xl text-ink2">
          Every recorded click, placed on the page where it landed and grouped by
          where in the world it came from.
        </p>
      </header>

      {/* current state of the setting itself */}
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-b border-rule pb-6 sm:grid-cols-4">
        <Stat k="Tracking" v={trackingEnabled ? "On" : "Off"} />
        <Stat k="Sample rate" v={`${Math.round(trackingSampleRate * 100)}%`} />
        <Stat k="Clicks held" v={`${stats.clicks} / ${maxStoredClicks()}`} />
        <Stat k="Sessions" v={String(stats.sessions)} />
        <Stat k="Countries" v={String(stats.places)} />
        <Stat k="First click" v={when(stats.first)} />
        <Stat k="Latest click" v={when(stats.last)} />
        <Stat k="Page" v={pathFilter ?? "All pages"} />
      </dl>

      {!trackingEnabled && (
        <p className="mt-6 border border-stamp/40 bg-white/60 px-4 py-3 text-sm text-ink2">
          Tracking is switched off, so nothing new is being recorded. Set{" "}
          <code className="font-mono">NEXT_PUBLIC_CLICK_TRACKING=on</code> and
          redeploy to start collecting.
        </p>
      )}

      {byPath(all).length > 1 && (
        <nav className="mt-6 flex flex-wrap items-center gap-2">
          <span className="label">Filter</span>
          <a href={link(null)} className="label border border-rule px-2 py-0.5 hover:border-ink hover:text-ink">
            All pages
          </a>
          {byPath(all).map((row) => (
            <a
              key={row.key}
              href={link(row.key)}
              className="label border border-rule px-2 py-0.5 hover:border-ink hover:text-ink"
            >
              {row.key} ({row.count})
            </a>
          ))}
        </nav>
      )}

      <section className="mt-8">
        <h2 className="label mb-3">Click map - full page, top to bottom</h2>
        <ClickMap clicks={clicks} />
      </section>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <TallyTable title="Section of the page" rows={bySection(clicks)} />
        <TallyTable title="What was clicked" rows={byElement(clicks)} />
        <TallyTable title="Where they came from" rows={byPlace(clicks)} />
        <TallyTable title="Referrer" rows={byReferrer(clicks)} />
        <TallyTable title="Destination of clicked links" rows={byLink(clicks)} empty="No links clicked yet" />
        <TallyTable title="Device" rows={byDevice(clicks)} />
      </div>

      <section className="mt-8">
        <h2 className="label mb-3">Most recent clicks</h2>
        <div className="doc-box overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="border-b border-rule">
                {["Time", "Section", "Element", "Position", "Origin"].map((h) => (
                  <th key={h} className="label px-3 py-2 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clicks.slice(0, 25).map((click, i) => (
                <tr key={`${click.sid}-${click.ts}-${i}`} className="border-b border-rule/60">
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-xs text-faint">
                    {when(click.ts)}
                  </td>
                  <td className="px-3 py-2 text-ink2">{click.section ?? "-"}</td>
                  <td className="max-w-[16rem] truncate px-3 py-2 text-ink" title={click.label || click.target}>
                    {click.label || click.target}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-xs text-faint">
                    {Math.round(click.nx * 100)}% / {Math.round(click.ny * 100)}%
                  </td>
                  <td className="px-3 py-2 text-ink2">
                    {[click.city, click.region, click.country]
                      .filter(Boolean)
                      .join(", ") || "-"}
                  </td>
                </tr>
              ))}
              {clicks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-6 text-center text-sm text-faint">
                    Nothing recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="mt-8 border-t border-rule pt-4">
        <p className="label">
          No IP addresses, cookies, or typed input are stored - only the click
          position, the element label, and coarse geography from the CDN edge.
        </p>
      </footer>
    </main>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="label">{k}</dt>
      <dd className="mt-0.5 font-display text-lg text-ink">{v}</dd>
    </div>
  );
}
