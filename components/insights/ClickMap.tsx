import type { ClickRecord } from "@/lib/tracking/types";

/**
 * The page-shaped click map: every click plotted at its position in the
 * document, so the page can be read top (masthead) to bottom (sign-off).
 * Overlapping dots multiply into darker blooms, which is the heat.
 */
export function ClickMap({ clicks }: { clicks: ClickRecord[] }) {
  if (clicks.length === 0) {
    return (
      <div className="doc-box flex h-64 items-center justify-center">
        <span className="label">No clicks recorded yet</span>
      </div>
    );
  }

  // ten horizontal bands, so the map has a readable depth scale beside it
  const bands = Array.from({ length: 10 }, (_, i) => {
    const lo = i / 10;
    const hi = (i + 1) / 10;
    const count = clicks.filter((c) => c.ny >= lo && c.ny < hi).length;
    return { lo, count };
  });
  const peak = Math.max(...bands.map((b) => b.count), 1);

  return (
    <div className="flex gap-3">
      <div className="doc-box relative h-[28rem] grow overflow-hidden bg-white/70">
        {/* fold lines: the page thirds, as a printed form would rule them */}
        <div className="pointer-events-none absolute inset-0">
          {[0.25, 0.5, 0.75].map((t) => (
            <div
              key={t}
              className="absolute left-0 right-0 border-t border-dashed border-rule"
              style={{ top: `${t * 100}%` }}
            />
          ))}
        </div>

        {clicks.map((click, i) => (
          <span
            key={`${click.sid}-${click.ts}-${i}`}
            title={`${click.label || click.target} - ${Math.round(click.nx * 100)}% across, ${Math.round(click.ny * 100)}% down`}
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-stamp/40 mix-blend-multiply"
            style={{ left: `${click.nx * 100}%`, top: `${click.ny * 100}%` }}
          />
        ))}
      </div>

      {/* depth scale: clicks per tenth of the page */}
      <div className="flex w-24 shrink-0 flex-col justify-between">
        {bands.map((band) => (
          <div key={band.lo} className="flex h-[10%] items-center gap-1.5">
            <div className="h-1 grow bg-rule">
              <div
                className="h-1 bg-seal"
                style={{ width: `${(band.count / peak) * 100}%` }}
              />
            </div>
            <span className="label w-5 text-right">{band.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
