import { Masthead } from "@/components/Masthead";
import { Hero } from "@/components/Hero";
import { SpecStrip } from "@/components/SpecStrip";
import { DocSection } from "@/components/DocSection";
import { Matrix } from "@/components/Matrix";
import { RecordLog } from "@/components/RecordLog";
import { SignOff } from "@/components/SignOff";
import { TrackingSetting } from "@/components/TrackingSetting";
import { about, profile } from "@/lib/profile";

export default function Home() {
  return (
    <main>
      <Masthead />
      <Hero />
      <SpecStrip />

      <DocSection id="scope" no="01" title="Scope">
        <div className="grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-12">
          <p className="label lg:col-span-3">Summary of work</p>
          <div className="space-y-4 lg:col-span-9">
            {about.map((p, i) => (
              <p
                key={i}
                className="max-w-2xl text-lg leading-relaxed text-ink2 first:text-ink"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </DocSection>

      <DocSection id="matrix" no="02" title="Competency Matrix">
        <Matrix />
      </DocSection>

      <DocSection id="record" no="03" title="Experience Record">
        <RecordLog />
      </DocSection>

      <DocSection id="signoff" no="04" title="Sign-Off">
        <SignOff />
      </DocSection>

      <footer data-track-section="footer">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6">
          <span className="label">
            {profile.docNo} &middot; Rev {profile.rev} &middot;{" "}
            {new Date().getFullYear()} {profile.name}
          </span>
          <TrackingSetting />
          <span className="label">End of document</span>
        </div>
      </footer>
    </main>
  );
}
