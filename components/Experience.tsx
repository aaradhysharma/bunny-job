import { experience } from "@/lib/profile";

export function Experience() {
  return (
    <div className="relative">
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[9px]" aria-hidden />
      <ol className="space-y-6">
        {experience.map((job) => (
          <li key={job.company} className="relative pl-8 sm:pl-10">
            <span
              className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border sm:h-5 sm:w-5 ${
                job.status === "live"
                  ? "border-accent bg-accent/20"
                  : "border-info/60 bg-info/10"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  job.status === "live" ? "bg-accent animate-pulseDot" : "bg-info"
                }`}
              />
            </span>
            <div className="card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-medium text-accent">{job.company}</span>
                <span className="text-xs text-muted">· {job.location}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                    job.status === "live"
                      ? "bg-accent/15 text-accent"
                      : "bg-info/15 text-info"
                  }`}
                >
                  {job.status === "live" ? "deployed · live" : "shipped"}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {job.points.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted">
                    <span className="mt-1 text-accent">&#8250;</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
