import { records } from "@/lib/profile";

export function RecordLog() {
  return (
    <ol className="space-y-px">
      {records.map((r) => (
        <li key={r.no} className="doc-box px-5 py-6">
          <div className="grid grid-cols-12 gap-x-6 gap-y-4">
            <div className="col-span-12 sm:col-span-3">
              <span className="font-mono text-xs text-faint">REC {r.no}</span>
              <p className="mt-1 font-mono text-xs text-ink2">{r.period}</p>
              {r.current && (
                <span className="mt-2 inline-block border border-seal px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-seal">
                  In effect
                </span>
              )}
            </div>

            <div className="col-span-12 sm:col-span-9">
              <h3 className="font-display text-xl text-ink">{r.role}</h3>
              <p className="mt-0.5 text-sm text-seal">
                {r.company}
                <span className="text-faint"> &middot; {r.location}</span>
              </p>
              <ul className="mt-3 space-y-1.5">
                {r.notes.map((n, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink2">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-seal" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
