import Image from "next/image";
import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" className="border-b border-ink">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-y-10 px-5 py-12 sm:py-16 lg:grid-cols-12 lg:gap-x-10">
        {/* left: editorial title block, intentionally off the center axis */}
        <div className="lg:col-span-7">
          <p className="label">Personnel Specification</p>
          <h1 className="mt-3 font-display text-5xl font-light leading-[0.95] tracking-tight text-ink sm:text-7xl">
            Sindhuja
            <br />
            <span className="font-semibold italic">Rao</span>
          </h1>

          <p className="mt-5 max-w-md font-mono text-sm text-seal">
            {profile.title}
          </p>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink2">
            {profile.summary}
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-1 gap-y-3 border-t border-rule pt-5 sm:grid-cols-2 sm:gap-x-6">
            <Field k="Status" v={profile.status} />
            <Field k="Mobility" v={profile.relocation} />
            <Field k="Base" v={profile.location} />
            <Field k="Reference" v={profile.docNo} />
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-seal"
            >
              Contact Sindhuja
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-sm text-ink2 hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={profile.resumePath}
              download
              className="link-underline text-sm text-ink2 hover:text-ink"
            >
              Download resume
            </a>
          </div>
        </div>

        {/* right: personnel ID card with engineering annotations + QC stamp */}
        <div className="lg:col-span-5">
          <figure className="relative mx-auto max-w-xs">
            <div className="doc-box bg-white/60 p-3">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="label">ID / {profile.docNo}</span>
                <span className="label">Rev {profile.rev}</span>
              </div>
              <div className="relative aspect-square overflow-hidden border border-rule">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 80vw, 320px"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between border-t border-rule pt-2">
                <span className="font-display text-sm font-semibold text-ink">
                  S. Rao
                </span>
                <span className="label">Quality Eng.</span>
              </figcaption>
            </div>

            {/* QC approval stamp, overlapping the corner */}
            <div className="stamp absolute -bottom-5 -left-4 rotate-[-13deg] animate-stampIn bg-paper/40 px-3 py-1.5 text-center leading-tight">
              <span className="block text-[0.7rem] font-semibold">Qualified</span>
              <span className="block text-[0.55rem] tracking-widest">
                CSQA / V&amp;V
              </span>
            </div>

            {/* annotation leader, like a drawing callout */}
            <div className="absolute -right-2 top-16 hidden translate-x-full items-center gap-2 xl:flex">
              <span className="h-px w-8 bg-ink" />
              <span className="label whitespace-nowrap">7 yrs verified</span>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="label">{k}</dt>
      <dd className="mt-0.5 text-sm text-ink">{v}</dd>
    </div>
  );
}
