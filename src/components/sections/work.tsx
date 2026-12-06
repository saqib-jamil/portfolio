import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { displayName, projects } from "@/content/projects";
import { Section, Tag } from "../section";

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      index="02"
      label="Selected work"
      title="Five products, tested end to end."
      intro="Product details are kept at a public level — no screenshots, client data or internal systems. Each case study separates what the product does from what I did."
    >
      <ul className="space-y-4">
        {featured.map((p) => (
          <li key={p.slug}>
            <div>
              <Link
                href={`/projects/${p.slug}`}
                data-testid="project-card"
                className="group grid gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink sm:p-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-5">
                  <p className="font-mono text-xs text-accent">{p.code}</p>
                  <h3 className="mt-3 font-serif text-4xl leading-none tracking-tight sm:text-5xl">
                    {displayName(p)}
                  </h3>
                  <p className="mt-3 text-sm text-muted">
                    {p.domain}, {p.employer}
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-6 md:col-span-7">
                  <p className="text-lg leading-relaxed">{p.summary}</p>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <ul className="flex flex-wrap gap-1.5" aria-label="Platforms and tools">
                      {[...p.platforms, ...p.tools.slice(0, 3)].map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      Read case study
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="label-mono mt-16">Also tested</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {more.map((p) => (
          <li key={p.slug}>
            <div>
              <Link
                href={`/projects/${p.slug}`}
                data-testid="project-card"
                className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line p-6 transition-colors hover:border-ink"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-serif text-3xl tracking-tight">{displayName(p)}</h4>
                    <span className="font-mono text-xs text-faint">{p.code}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {p.domain}, {p.employer}
                  </p>
                  <p className="mt-4 leading-relaxed">{p.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                  Read case study
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
