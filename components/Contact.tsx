import { profile } from "@/lib/profile";

export function Contact() {
  return (
    <div className="card p-6 sm:p-8">
      <p className="font-mono text-sm text-accent">{">"} let&apos;s talk</p>
      <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
        Hiring for a full-time Quality role?
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        {profile.name} is ready to relocate anywhere in the US and is seeking an
        employer open to H1B sponsorship. Reach out by email or LinkedIn — fast to
        respond.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-info/60"
        >
          LinkedIn profile
        </a>
      </div>
    </div>
  );
}
