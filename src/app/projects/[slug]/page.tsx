import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { displayName, getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { Tag } from "@/components/section";
import { CaseToc } from "@/components/case-toc";
import { RoleMap } from "@/components/role-map";

/** Only the projects generated at build time exist; anything else is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  const title = `${displayName(p)} — QA case study`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, description: p.summary, url: `/projects/${p.slug}`, type: "article" },
  };
}

const steps = [
  { id: "product", label: "The product" },
  { id: "responsibilities", label: "My responsibilities" },
  { id: "challenges", label: "Testing challenges" },
  { id: "approach", label: "Approach" },
  { id: "methods", label: "Methods & tools" },
  { id: "outcomes", label: "Outcomes" },
];

function Block({ id, children }: { id: string; children: React.ReactNode }) {
  const n = steps.findIndex((s) => s.id === id);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-12">
      <h2 id={`${id}-title`} className="label-mono mb-6">
        <span className="text-accent">{String(n + 1).padStart(2, "0")}</span> {steps[n].label}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-2xl space-y-3">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[1rem_1fr] gap-2 text-lg leading-relaxed">
          <span className="text-accent" aria-hidden="true">
            —
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="pb-24 pt-10 sm:pt-16">
      <div className="container-page">
        <Link href="/#work" className="inline-flex min-h-6 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All work
        </Link>

        <header className="mt-10">
          <p className="label-mono">
            <span className="text-accent">{p.code}</span> Case study, {p.domain.toLowerCase()}
          </p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,9vw,6rem)] leading-[0.95] tracking-tight">
            {displayName(p)}
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-2xl leading-snug text-balance text-muted sm:text-3xl">
            {p.summary}
          </p>
        </header>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {[
            ["Company", p.employer],
            ["My role", p.role],
            ["Period", p.period],
            ["Platforms", p.platforms.join(", ")],
          ].map(([k, v]) => (
            <div key={k} className="bg-surface p-5">
              <dt className="label-mono">{k}</dt>
              <dd className="mt-2 font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="scope-title" className="mt-10" data-testid="scope">
          <h2 id="scope-title" className="label-mono">
            Scope at a glance
          </h2>
          <ul className="mt-4 grid gap-6 sm:grid-cols-3">
            {p.scope.map((s) => (
              <li key={s.label} className="flex items-baseline gap-3 border-t border-line pt-4">
                <span className="font-serif text-4xl leading-none tracking-tight text-accent">{s.value}</span>
                <span className="text-sm leading-snug text-muted">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 lg:grid lg:grid-cols-12 lg:gap-8">
          <aside className="hidden lg:col-span-3 lg:block">
            <CaseToc items={steps} />
          </aside>

          <div className="lg:col-span-9">
            <Block id="product">
              <p className="max-w-2xl text-lg leading-relaxed">{p.product.overview}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-medium">Who uses it</h3>
                  <ul className="mt-3 space-y-1.5 text-muted">
                    {p.product.users.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium">Key features</h3>
                  <ul className="mt-3 space-y-1.5 text-muted">
                    {p.product.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {site.showRoleMaps && p.roleMap && <RoleMap map={p.roleMap} />}
            </Block>

            <Block id="responsibilities">
              <Bullets items={p.responsibilities} />
            </Block>

            <Block id="challenges">
              <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {p.challenges.map((c) => (
                  <li key={c.title} className="rounded-2xl border border-line bg-surface p-6">
                    <h3 className="text-lg font-medium tracking-tight">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{c.detail}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="approach">
              <Bullets items={p.approach} />
            </Block>

            <Block id="methods">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-medium">Testing methods</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.methods.map((m) => (
                      <li key={m}>
                        <Tag>{m}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium">Tools</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.tools.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Block>

            <Block id="outcomes">
              <ul className="max-w-2xl space-y-3">
                {p.outcomes.map((o) => (
                  <li key={o} className="grid grid-cols-[1.5rem_1fr] gap-2 text-lg leading-relaxed">
                    <span className="font-mono text-pass" aria-hidden="true">
                      ✓
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </Block>

            <p className="border-t border-line pt-8 text-sm text-faint">
              Confidentiality: this case study describes the product at a public level only. No screenshots, client
              data, credentials or internal systems are shown.
            </p>
          </div>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="group mt-16 flex items-center justify-between gap-6 rounded-2xl bg-ink p-8 text-bg sm:p-10"
        >
          <span>
            <span className="font-mono text-sm opacity-70">Next case study</span>
            <span className="mt-2 block font-serif text-3xl sm:text-4xl">{displayName(next)}</span>
          </span>
          <ArrowRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
