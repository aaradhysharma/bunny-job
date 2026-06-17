import { competencies } from "@/lib/profile";

export function Matrix() {
  return (
    <div className="doc-box overflow-hidden">
      <div className="grid grid-cols-12 border-b border-ink bg-paper2/60 px-4 py-2.5">
        <span className="label col-span-12 sm:col-span-5">Competency</span>
        <span className="label hidden sm:col-span-3 sm:block">Domain</span>
        <span className="label hidden sm:col-span-4 sm:block">Applied to</span>
      </div>
      <ul>
        {competencies.map((c) => (
          <li
            key={c.skill}
            className="grid grid-cols-12 items-baseline gap-y-1 border-b border-rule px-4 py-4 last:border-b-0"
          >
            <span className="col-span-12 font-display text-lg text-ink sm:col-span-5">
              {c.skill}
            </span>
            <span className="col-span-6 font-mono text-xs uppercase tracking-wider text-seal sm:col-span-3">
              {c.domain}
            </span>
            <span className="col-span-12 text-sm text-ink2 sm:col-span-4">
              {c.applied}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
