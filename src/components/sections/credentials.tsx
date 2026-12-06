import { Download, ExternalLink } from "lucide-react";
import { certifications, education } from "@/content/certifications";
import { site } from "@/content/site";
import { Section } from "../section";
import { ButtonAnchor, StatusMark } from "../ui";

export function Credentials() {
  return (
    <Section id="credentials" index="06" label="Certifications" title="Learning, documented.">
      <div className="grid gap-12 md:grid-cols-[2fr_1fr] md:gap-10">
        <ul className="border-t border-line">
          {certifications.map((c) => (
            <li
              key={c.title}
              className="flex flex-col gap-2 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-muted">{c.issuer}</p>
              </div>
              {c.status === "completed" ? (
                <StatusMark status="pass">Completed</StatusMark>
              ) : (
                <StatusMark status="pending">{c.note ?? "In progress"}</StatusMark>
              )}
            </li>
          ))}
        </ul>

        <div>
          <p className="label-mono">Education</p>
          <p className="mt-3 font-serif text-2xl">{education.degree}</p>
          <p className="text-muted">
            {education.institution}, {education.period}
          </p>
        </div>
      </div>

      <div
        id="resume"
        className="mt-20 flex flex-col gap-6 rounded-2xl bg-ink p-8 text-bg sm:p-10 xl:flex-row xl:items-center xl:justify-between"
      >
        <div>
          <p className="font-mono text-sm opacity-70">Resume (PDF)</p>
          <p className="mt-3 max-w-md font-serif text-3xl leading-tight sm:text-4xl">Prefer everything on one page?</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonAnchor
            variant="inverse"
            href={site.resumePath}
            download={site.resumeFileName}
            data-testid="resume-download"
          >
            <Download className="size-4" aria-hidden="true" />
            Download resume
          </ButtonAnchor>
          <ButtonAnchor variant="inverse-outline" href={site.resumePath} target="_blank" rel="noopener noreferrer">
            Open in browser
            <ExternalLink className="size-4" aria-hidden="true" />
          </ButtonAnchor>
        </div>
      </div>
    </Section>
  );
}
