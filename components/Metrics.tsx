import { metrics } from "@/lib/profile";

export function Metrics() {
  return (
    <section className="mx-auto max-w-5xl px-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="card p-4">
            <div className="font-mono text-2xl font-semibold text-accent">
              {m.value}
            </div>
            <div className="mt-1 text-sm font-medium text-white">{m.label}</div>
            <div className="mt-0.5 text-xs text-muted">{m.hint}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
