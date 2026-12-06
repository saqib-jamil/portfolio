import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page pb-8 pt-20 sm:pt-28">
        <p
          className="max-w-4xl font-serif text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.98] tracking-tight text-balance"
          data-testid="closing-statement"
        >
          Let&apos;s ship something <em className="text-accent">reliable.</em>
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-flex min-h-6 items-center font-mono text-sm underline decoration-line underline-offset-4 transition-colors hover:decoration-accent sm:text-base"
        >
          {site.email}
        </a>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}, {site.title}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-ink">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center hover:text-ink">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.resumePath} download={site.resumeFileName} className="inline-flex min-h-6 items-center hover:text-ink">
                Resume
              </a>
            </li>
            <li>
              <Link href="/#top" className="inline-flex min-h-6 items-center hover:text-ink">
                Back to top
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
