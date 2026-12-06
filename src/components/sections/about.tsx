import { about } from "@/content/site";
import { Section } from "../section";

export function About() {
  return (
    <Section
      id="about"
      index="05"
      label="About"
      title={
        <>
          From careful manual testing to automation built into the release pipeline.
        </>
      }
    >
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="label-mono mb-4">How I approach quality</h3>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {about.principles.map((p) => (
            <li key={p.title} className="bg-surface p-6 sm:p-8">
              <div>
                <h4 className="text-lg font-medium tracking-tight">{p.title}</h4>
                <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
