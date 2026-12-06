import { deliverables, engagementSteps, services } from "@/content/services";
import { Section } from "../section";
import { ButtonLink } from "../ui";

export function Services() {
  return (
    <Section
      id="services"
      index="07"
      label="Freelance services"
      title="Testing help for teams and founders."
      intro="Alongside my full-time work, I take on focused QA engagements. Here is what that looks like, in plain language."
    >
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {services.map((s) => (
          <li key={s.title} className="bg-bg p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.plain}</p>
              <p className="mt-4 font-mono text-xs text-faint">{s.includes.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-10">
        <div>
          <h3 className="font-medium tracking-tight">How a project works</h3>
          {/* A real sequence, so the steps are numbered. */}
          <ol className="mt-5 space-y-5" data-testid="freelance-process">
            {engagementSteps.map((p, i) => (
              <li key={p.step} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium">{p.step}</p>
                  <p className="mt-1 leading-relaxed text-muted">{p.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="font-medium tracking-tight">What you receive</h3>
          <ul className="mt-5 space-y-3" data-testid="freelance-deliverables">
            {deliverables.map((d) => (
              <li key={d} className="grid grid-cols-[1.25rem_1fr] gap-2 leading-relaxed">
                <span className="font-mono text-pass" aria-hidden="true">
                  ✓
                </span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">Not sure which you need? Describe your product and I&apos;ll suggest a scope.</p>
        <ButtonLink href="/#contact">Discuss a project</ButtonLink>
      </div>
    </Section>
  );
}
