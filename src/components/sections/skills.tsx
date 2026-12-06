import { core, learning, workflow } from "@/content/skills";
import { Section, Tag } from "../section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title="Tools and techniques, in the order I use them."
      intro="Grouped by the testing workflow, from planning to reporting. Every tool below has been used in professional work; the highlighted ones are my core stack."
    >
      <div className="mb-10 rounded-2xl border border-line bg-surface p-5 sm:p-6" data-testid="core-stack">
        <h3 className="font-medium tracking-tight">Core stack</h3>
        <p className="mt-1 text-sm text-muted">What I use most in day-to-day work.</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {core.map((c) => (
            <li key={c}>
              <Tag core>{c}</Tag>
            </li>
          ))}
        </ul>
      </div>

      <ol className="border-t border-line" data-testid="skill-workflow">
        {workflow.map((s, i) => (
          <li key={s.stage} className="grid gap-6 border-b border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <div>
              <p className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
                <span className="text-faint" aria-hidden="true">
                  {i < workflow.length - 1 ? "  →" : ""}
                </span>
              </p>
              <h3 className="mt-2 font-serif text-3xl tracking-tight">{s.stage}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.summary}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {s.groups.map((g) => (
                <div key={g.title}>
                  <h4 className="font-medium tracking-tight">{g.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{g.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <li key={item}>
                        <Tag core={core.includes(item)}>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <dl className="mt-8 flex flex-col gap-x-8 gap-y-3 text-sm sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-pass" aria-hidden="true" />
          <dt className="sr-only">Status</dt>
          <dd className="text-muted">Used in professional work</dd>
        </div>
        {learning.map((l) => (
          <div key={l} className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-pending" aria-hidden="true" />
            <dt className="sr-only">In progress</dt>
            <dd className="text-muted">In progress: {l}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
