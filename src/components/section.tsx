import type { ReactNode } from "react";

/**
 * Numbered editorial section.
 * ≥1024px: a 3-column label rail (the label stays pinned while the section
 * scrolls) and 9 columns of content. Below that, the label sits above the heading.
 */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="container-page lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <p className="label-mono lg:sticky lg:top-24 lg:pt-3" data-testid="section-label">
            <span className="text-accent">{index}</span> {label}
          </p>
        </div>

        <div className="mt-6 lg:col-span-9 lg:mt-0">
          <div>
            <h2
              id={`${id}-title`}
              className="max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl"
            >
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
          <div className="mt-12 sm:mt-16">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Tag({ children, core = false }: { children: ReactNode; core?: boolean }) {
  return (
    <span
      data-core={core ? "true" : undefined}
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.7rem] tracking-wide ${
        core ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}
