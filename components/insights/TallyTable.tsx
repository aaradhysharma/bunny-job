import type { Tally } from "@/lib/tracking/summary";

/** A ranked list with a share bar - the report's one repeated building block. */
export function TallyTable({
  title,
  rows,
  empty = "No data",
}: {
  title: string;
  rows: Tally[];
  empty?: string;
}) {
  return (
    <section className="doc-box p-4">
      <h3 className="label mb-3 border-b border-rule pb-2">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-sm text-faint">{empty}</p>
      ) : (
        <ol className="space-y-2">
          {rows.map((row) => (
            <li key={row.key}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm text-ink2" title={row.key}>
                  {row.key}
                </span>
                <span className="font-mono text-xs text-ink">
                  {row.count}
                  <span className="text-faint">
                    {" "}
                    / {Math.round(row.share * 100)}%
                  </span>
                </span>
              </div>
              <div className="mt-1 h-1 bg-paper2">
                <div
                  className="h-1 bg-seal"
                  style={{ width: `${Math.max(row.share * 100, 1.5)}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
