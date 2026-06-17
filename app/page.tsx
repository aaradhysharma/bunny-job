import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { about, profile } from "@/lib/profile";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Metrics />

      <Section id="about" index="01" title="About">
        <div className="card p-6 sm:p-8">
          <div className="space-y-4">
            {about.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="skills" index="02" title="Coverage">
        <Skills />
      </Section>

      <Section id="experience" index="03" title="Pipeline">
        <Experience />
      </Section>

      <Section id="contact" index="04" title="Contact">
        <Contact />
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 font-mono text-xs text-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="text-accent">all checks passed ✓</span>
        </div>
      </footer>
    </main>
  );
}
