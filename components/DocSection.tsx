export function DocSection({
  id,
  no,
  title,
  children,
}: {
  id: string;
  no: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-ink">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="mb-8 flex items-baseline gap-4">
          <span className="font-mono text-sm text-seal">{no}</span>
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
