import Link from "next/link";
import { experience } from "@/content/experience";
import { displayName, getProject } from "@/content/projects";
import { Section, Tag } from "../section";
import { site } from "@/content/site";
import { StatusMark } from "../ui";

export function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      label="Experience"
      title={`${site.experience} across three QA roles, from manual testing to CI-integrated automation.`}
    >
      {/* Timeline rail: a hairline with one node per role; the current role is accented. */}
      <ol className="ml-1 border-l border-line" data-testid="timeline">
        {experience.map((role) => (
          <li key={role.company} className="relative pb-16 pl-8 last:pb-2 sm:pl-10">
            <span
              aria-hidden="true"
              data-current={role.current ? "true" : undefined}
              className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full ${
                role.current ? "bg-accent ring-4 ring-accent-soft" : "border border-ink bg-bg"
              }`}
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-sm text-muted">{role.period}</p>
                {role.current && (
                  <StatusMark status="current" pill>
                    Current role
                  </StatusMark>
                )}
              </div>

              <h3 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{role.company}</h3>
              <p className="mt-1 font-medium">{role.title}</p>
              <p className="mt-3 max-w-2xl text-muted">{role.summary}</p>

              <ul className="mt-6 max-w-2xl space-y-2.5">
                {role.responsibilities.map((r) => (
                  <li key={r} className="grid grid-cols-[1rem_1fr] gap-2 leading-relaxed">
                    <span className="text-accent" aria-hidden="true">
                      —
                    </span>
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
                <div>
                  <p className="label-mono">Tools</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {role.tools.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label-mono">Projects</p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {role.projects.map((slug) => {
                      const p = getProject(slug);
                      if (!p) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/projects/${slug}`}
                            className="inline-flex min-h-6 items-center text-sm underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                          >
                            {displayName(p)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
