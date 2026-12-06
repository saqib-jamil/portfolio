import Image from "next/image";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "../icons";
import { ButtonAnchor, ButtonLink, IconLink } from "../ui";

const spec: [string, string][] = [
  ["Role", site.title],
  ["Experience", site.experience],
  ["Platforms", "Web, iOS, Android"],
  ["Automation", "Playwright, Appium, Cypress"],
  ["API & data", "Postman, SQL"],
  ["CI & security", "Docker, CI/CD, OWASP ZAP"],
  ["Based in", site.location],
];

const domains = ["Education", "Sports", "Logistics", "Health & wellness", "Disability support"];

/* Timing for the spec sheet "test run" — the page's one orchestrated moment. */
const START = 0.35;
const STEP = 0.12;
const DONE = START + spec.length * STEP + 0.1;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pb-16 pt-8 sm:pb-24 lg:pt-10">
      <div className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="label-mono">
            {site.title}, {site.location}
          </p>

          <h1 id="hero-title" className="mt-5 font-serif text-[clamp(3.25rem,10vw,6.5rem)] leading-[0.92] tracking-tight">
            Saqib{" "}
            {/* Two lines on small screens; one line on wide screens so the actions stay on the first screen. */}
            <br className="lg:hidden" />
            Jamil<span className="text-accent">.</span>
          </h1>

          <p className="mt-6 max-w-xl font-serif text-xl leading-snug text-balance sm:text-2xl">
            Test automation and hands-on QA for web and native mobile products.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>


          <div className="mt-6 flex flex-wrap items-center gap-3" data-testid="hero-ctas">
            <ButtonLink href="/#work">View my work</ButtonLink>
            <ButtonAnchor
              variant="outline"
              href={site.resumePath}
              download={site.resumeFileName}
              data-testid="hero-resume"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </ButtonAnchor>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
            <IconLink href={site.links.linkedin} label="LinkedIn profile">
              <LinkedinIcon className="size-5" />
            </IconLink>
            <IconLink href={site.links.github} label="GitHub profile">
              <GithubIcon className="size-5" />
            </IconLink>
          </div>
          <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-sm">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-pass opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-pass" />
            </span>
            {site.status}
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative aspect-[5/4] sm:aspect-[4/3] lg:aspect-square">
              <Image
                src={site.photo}
                alt="Portrait of Saqib Jamil"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <figcaption className="font-mono text-xs" data-testid="spec-sheet">
              <div className="flex items-center justify-between border-y border-line px-4 py-2.5 text-muted">
                <span>profile.spec.ts</span>
                <span className="relative">
                  <span
                    aria-hidden="true"
                    className="spec-running absolute right-0 whitespace-nowrap text-faint"
                    style={{ animationDelay: `${DONE}s` }}
                  >
                    running…
                  </span>
                  <span className="spec-passed text-pass" style={{ animationDelay: `${DONE}s` }}>
                    ✓ {spec.length} passed
                  </span>
                </span>
              </div>
              <dl className="divide-y divide-line">
                {spec.map(([k, v], i) => (
                  <div
                    key={k}
                    className="spec-row grid grid-cols-[7.5rem_1fr_1rem] gap-3 px-4 py-2.5"
                    style={{ animationDelay: `${START + i * STEP}s` }}
                  >
                    <dt className="text-faint">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                    <span
                      aria-hidden="true"
                      className="spec-tick text-pass"
                      style={{ animationDelay: `${START + i * STEP + 0.15}s` }}
                    >
                      ✓
                    </span>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="container-page mt-16 sm:mt-24">
        <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="label-mono shrink-0">Products tested in</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-serif text-xl sm:text-2xl">
            {domains.map((d, i) => (
              <li key={d} className="flex items-baseline gap-6">
                {d}
                {i < domains.length - 1 && (
                  <span className="text-faint" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
