import { profile } from "@/lib/profile";

export function SignOff() {
  return (
    <div className="doc-box px-6 py-8 sm:px-10 sm:py-12">
      <p className="max-w-xl font-display text-2xl leading-snug text-ink sm:text-3xl">
        Reviewing candidates for a full-time quality role? Let&apos;s talk.
      </p>
      <p className="mt-3 max-w-xl text-ink2">
        Open to relocating anywhere in the US. Fast to respond by email or
        LinkedIn.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2">
        <div>
          <span className="label">Email</span>
          <a
            href={`mailto:${profile.email}`}
            className="link-underline mt-1 block font-display text-lg text-ink hover:text-seal"
          >
            {profile.email}
          </a>
        </div>
        <div>
          <span className="label">LinkedIn</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline mt-1 block font-display text-lg text-ink hover:text-seal"
          >
            {profile.linkedinHandle}
          </a>
        </div>
      </div>

      {/* signature line, like a controlled document sign-off */}
      <div className="mt-10 flex items-end justify-between gap-4">
        <div className="grow">
          <div className="h-px w-full max-w-xs bg-ink" />
          <span className="label mt-1.5 block">Prepared by {profile.name}</span>
        </div>
        <span className="label whitespace-nowrap">Eff. {profile.effective}</span>
      </div>
    </div>
  );
}
