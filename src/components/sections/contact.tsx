import { site } from "@/content/site";
import { ContactForm } from "../contact-form";
import { CopyEmail } from "../copy-email";
import { GithubIcon, LinkedinIcon } from "../icons";
import { Section } from "../section";

export function Contact() {
  return (
    <Section
      id="contact"
      index="08"
      label="Contact"
      title={
        <>
          Hiring a QA engineer, or need your product tested? Let&apos;s talk.
        </>
      }
      intro="Whether you're hiring for a full-time or part-time QA role — locally, remotely or abroad — or need a product tested, send a message and I'll reply by email."
    >
      <div className="grid gap-12 md:grid-cols-[5fr_7fr] md:gap-10">
        <div>
          <p className="label-mono">Email</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 block break-all font-serif text-2xl underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
          >
            {site.email}
          </a>
          <CopyEmail email={site.email} />

          <p className="label-mono mt-10">Elsewhere</p>
          <ul className="mt-3 space-y-3">
            <li>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-accent"
              >
                <GithubIcon className="size-5" />
                GitHub
              </a>
            </li>
          </ul>

          <p className="label-mono mt-10">Working together</p>
          <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
            {site.availability.map((a) => (
              <div key={a.label} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5">
                <dt className="text-muted">{a.label}</dt>
                <dd>{a.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
