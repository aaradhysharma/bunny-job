import { skills } from "@/lib/profile";

export function Skills() {
  return (
    <div className="card p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between font-mono text-xs text-muted">
        <span>test coverage report</span>
        <span className="text-accent">core competencies</span>
      </div>
      <div className="space-y-5">
        {skills.map((s) => (
          <div key={s.name}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium text-white">{s.name}</span>
              <span className="font-mono text-xs text-accent">{s.level}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-panel2">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accentDim to-accent"
                style={{ width: `${s.level}%`, animation: "fillBar 1.1s ease-out" }}
              />
            </div>
            <p className="mt-1 font-mono text-xs text-muted">{s.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
