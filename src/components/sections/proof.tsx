import { qaProof } from "@/content/qa-proof";
import { site } from "@/content/site";
import { GithubIcon } from "../icons";
import { Section } from "../section";
import { ButtonAnchor } from "../ui";

/** Client work is confidential, so the site itself is the inspectable work sample. */
export function Proof() {
  return (
    <Section
      id="testing"
      index="03"
      label="How this site is tested"
      title="This portfolio is tested like a product."
      intro="Client work is confidential, so here is work you can inspect: this site is checked by its own Playwright suite, run against the production build."
    >
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4" data-testid="qa-stats">
        {qaProof.stats.map((s) => (
          <div key={s.label} className="bg-surface p-5 sm:p-6">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-serif text-5xl leading-none tracking-tight">{s.value}</span>
              <span className="mt-3 block text-sm leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-xs text-faint">Latest full run: {qaProof.runDate}</p>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-medium tracking-tight">What every run checks</h3>
          <ul className="mt-4 space-y-2.5">
            {qaProof.covers.map((c) => (
              <li key={c} className="grid grid-cols-[1.25rem_1fr] gap-2 leading-relaxed">
                <span className="font-mono text-pass" aria-hidden="true">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-medium tracking-tight">Bugs found and fixed during testing</h3>
          <ul className="mt-4 space-y-2.5">
            {qaProof.defects.map((d) => (
              <li key={d} className="grid grid-cols-[1.25rem_1fr] gap-2 leading-relaxed">
                <span className="font-mono text-accent" aria-hidden="true">
                  ●
                </span>
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Each fix was confirmed by rerunning the tests that caught it.</p>
        </div>
      </div>

      {/* Links to the test suite once the repo is public; until then, honestly labelled as the profile. */}
      <ButtonAnchor
        variant="outline"
        className="mt-12"
        href={qaProof.repoUrl ?? site.links.github}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="qa-github"
      >
        <GithubIcon className="size-4" />
        {qaProof.repoUrl ? "View the full test suite on GitHub" : "See my work on GitHub"}
        <span className="sr-only"> (opens in a new tab)</span>
      </ButtonAnchor>
    </Section>
  );
}
