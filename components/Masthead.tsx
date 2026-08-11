import { profile } from "@/lib/profile";

const index = [
  { href: "#scope", n: "01", label: "Scope" },
  { href: "#matrix", n: "02", label: "Matrix" },
  { href: "#record", n: "03", label: "Record" },
  { href: "#signoff", n: "04", label: "Sign-off" },
];

export function Masthead() {
  return (
    <header
      data-track-section="masthead"
      className="sticky top-0 z-50 border-b border-ink bg-paper/95 backdrop-blur"
    >
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <a href="#top" className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-tight text-ink">
              {profile.name}
            </span>
            <span className="label">Quality Engineering Dossier</span>
          </a>

          <nav aria-label="Document index" className="hidden sm:block">
            <ol className="flex items-center gap-5">
              {index.map((i) => (
                <li key={i.href}>
                  <a
                    href={i.href}
                    className="link-underline text-sm text-ink2 hover:text-ink"
                  >
                    <span className="label mr-1.5 align-middle">{i.n}</span>
                    {i.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <a
            href={profile.resumePath}
            download
            className="label border border-ink px-2.5 py-1 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Resume PDF
          </a>
        </div>
      </div>
    </header>
  );
}
