import { profile } from "@/lib/profile";

const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "coverage" },
  { href: "#experience", label: "pipeline" },
  { href: "#contact", label: "contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-mono text-sm text-accent">
          <span className="text-muted">~/</span>
          {profile.name.split(" ")[0].toLowerCase()}
          <span className="text-muted">.qa</span>
        </a>
        <ul className="hidden gap-6 font-mono text-xs text-muted sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resumePath}
          download
          className="rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/20"
        >
          resume.pdf
        </a>
      </nav>
    </header>
  );
}
