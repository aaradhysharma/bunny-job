import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-backdrop absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-16 sm:pt-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs text-accent animate-floatUp">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulseDot" />
          {profile.availability}
        </div>

        <h1 className="animate-floatUp text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 animate-floatUp font-mono text-lg text-accent sm:text-xl">
          {profile.title}
        </p>
        <p className="mt-6 max-w-2xl animate-floatUp text-base leading-relaxed text-muted sm:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-info">@</span>
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-warn">&#8594;</span>
            {profile.relocation}
          </span>
        </div>

        {/* test-runner card: the unique, QA-themed centerpiece */}
        <div className="card mt-10 max-w-2xl overflow-hidden animate-floatUp">
          <div className="flex items-center gap-2 border-b border-line bg-panel2 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            <span className="ml-3 font-mono text-xs text-muted">
              qa-suite — readiness check
            </span>
          </div>
          <div className="space-y-1.5 px-4 py-4 font-mono text-sm">
            <Line ok>verify candidate.eligibility — passed</Line>
            <Line ok>validate experience.years &gt;= 7 — passed</Line>
            <Line ok>check relocation.us_wide === true — passed</Line>
            <Line ok>assert role.type === &quot;full-time&quot; — passed</Line>
            <Line pending>sponsor.h1b — awaiting employer</Line>
            <div className="pt-2 text-accent">
              <span className="text-muted">{">"}</span> 4 passed, 1 pending ·{" "}
              <span className="text-white">ready to start</span>
              <span className="ml-0.5 inline-block animate-blink">_</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Email Sindhuja
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-info/60"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumePath}
            download
            className="rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent/60"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

function Line({
  children,
  ok,
  pending,
}: {
  children: React.ReactNode;
  ok?: boolean;
  pending?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className={ok ? "text-accent" : "text-warn"}>
        {ok ? "\u2713" : pending ? "\u25CB" : "\u2022"}
      </span>
      <span className="text-muted">{children}</span>
    </div>
  );
}
