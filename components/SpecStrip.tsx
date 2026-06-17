import { spec } from "@/lib/profile";

export function SpecStrip() {
  return (
    <section aria-label="Specification summary" className="border-b border-ink">
      <div className="mx-auto max-w-5xl px-5">
        <dl className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3 lg:grid-cols-6">
          {spec.map((s) => (
            <div key={s.k} className="border-b border-r border-rule px-4 py-5">
              <dt className="label">{s.k}</dt>
              <dd className="mt-1.5 font-display text-base leading-tight text-ink">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
