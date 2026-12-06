# Saqib Jamil — QA Engineering Portfolio

Personal portfolio for **Saqib Jamil, SQA Automation Engineer**. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Lucide icons. Motion is pure CSS (no animation library). Fully static: no database and no backend.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

## Testing (Playwright)

The site is checked by an end-to-end Playwright suite in `tests/`. It runs against the **production build** in Chromium, Firefox and WebKit (Safari) on desktop, a Pixel 7 and an iPhone 14, and a Galaxy Tab plus an iPad in portrait and landscape.

```bash
npx playwright install     # first time only: downloads the browsers
npm run build
npm test                   # all browsers
npm run test:chromium      # quicker single-browser run
npm run test:report        # open the HTML report from the last run
```

To test the live site instead of a local build, run `BASE_URL=https://your-site.vercel.app npm test`.

| File | What it checks |
|---|---|
| `home.spec.ts` | Hero, all sections, employers, project cards, ISTQB shown as pending, no "white-label", images load, no failed requests |
| `navigation.spec.ts` | Desktop nav scrolls to each section, logo link, skip link; mobile menu opens, navigates and closes on Escape |
| `links.spec.ts` | Every internal link returns 200, anchors exist, external links use `target="_blank"` + `rel="noopener"`, profile URLs |
| `resume.spec.ts` | PDF is served, download has the right file name, every resume link uses one path |
| `theme.spec.ts` | Follows OS preference; toggle switches and persists after reload |
| `contact.spec.ts` | Required-field errors, invalid email, errors clear on edit, pre-filled email on valid input |
| `projects.spec.ts` | All 5 case studies render every block, cards open them, next-link cycle, real 404 status |
| `seo.spec.ts` | Meta description, Open Graph, JSON-LD, single h1, sitemap, robots.txt, 1200×630 OG image |
| `audit.spec.ts` | Full audit: WCAG scan on every page and theme, heading order, unique titles, alt text, focus rings, keyboard form submit, mobile-menu focus, touch targets, theme toggle state, motion run, GitHub link, 404 on every viewport |
| `refinements.spec.ts` | Design refinements R1–R7 |
| `a11y-responsive.spec.ts` | axe-core WCAG 2.1 AA scan (light and dark), keyboard reachability, no horizontal overflow from 320–1440px, nav breakpoint |

Every test also fails if the browser logs a console error (`tests/fixtures.ts`).

The latest audit results, defects and fixes are in [QA-TEST-REPORT.md](QA-TEST-REPORT.md).

## Updating content (no design changes needed)

All editable content lives in `src/content/`:

| File | What it controls |
|---|---|
| `site.ts` | Name, title, intro, email, links, SEO text, About section, product-name switch |
| `experience.ts` | Career timeline |
| `projects.ts` | Case studies (product details are kept separate from personal contribution) |
| `skills.ts` | Skill groups, plus the in-progress list |
| `services.ts` | Freelance services |
| `certifications.ts` | Certifications (`completed` / `pending`) and education |

**Common updates**
- **Replace the resume:** overwrite `public/resume/Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf` with the new PDF, keeping the same file name.
- **Change the photo:** replace `public/images/saqib-jamil.jpg` (a square JPEG under ~200 KB works best).
- **ISTQB result arrives:** in `certifications.ts`, set the ISTQB entry's `status` to `"completed"` and remove its `note`. Also remove that entry from `learning` in `skills.ts`.
- **Hide product names:** set `showProductNames: false` in `site.ts`. Every project then appears under its neutral description.
- **Add a freelance profile:** add the URL to `links` in `site.ts` and render it in `components/sections/contact.tsx`.

## Project structure

```
src/
  app/
    layout.tsx               fonts, metadata, theme script, header/footer
    page.tsx                 homepage (sections in order)
    projects/[slug]/page.tsx case study pages (statically generated)
    not-found.tsx, error.tsx custom 404 and error boundary
    sitemap.ts, robots.ts    SEO files
    opengraph-image.tsx      generated 1200×630 social preview
    icon.svg                 favicon
  components/
    sections/                hero, about, skills, experience, work, services, credentials, contact
    header.tsx               sticky nav, mobile menu, theme toggle
    contact-form.tsx         validated form (opens the visitor's email app)
    ui.tsx                   shared primitives: Button, ButtonLink, ButtonAnchor, IconLink, StatusMark, Label
    case-toc.tsx, role-map.tsx  case-study "test steps" and role × feature map
  content/                   all editable text and data
public/
  resume/                    downloadable PDF
  images/                    headshot
```

## Key technical decisions

- **Static generation.** Every page is prerendered at build time, so it loads fast and is cheap to host.
- **Theme without flash.** A small inline script sets `data-theme` before first paint, using the saved preference or the OS setting.
- **Contact form without a backend.** The form validates input, then opens a pre-filled email to the site owner. To receive submissions directly instead, create a free [Formspree](https://formspree.io) form and change `onSubmit` in `contact-form.tsx` to `POST` to it.
- **Accessibility.** The site has a skip link, semantic landmarks, labelled controls, form errors announced with `role="alert"`, visible focus rings, and reduced-motion support.
- **Honest content.** No invented metrics. Skill and certification status is shown explicitly.

## Deployment

**Live site:** https://saqib-jamil.vercel.app
**Hosting:** Vercel project `saqib-jamil` (team "Sakii"), linked to this repository.

- **Every push to `main` deploys to production automatically.** Pull requests and other branches get private preview URLs (Vercel Authentication protects previews only; production is public).
- `NEXT_PUBLIC_SITE_URL` is set in Vercel (Production) to `https://saqib-jamil.vercel.app`. The sitemap, canonical URLs and social previews use it.

**Typical update:** edit a file in `src/content/`, then

```bash
npm run build && npm test          # check locally first
git add -A && git commit -m "Update content"
git push                           # Vercel deploys in about a minute
```

To test the live site instead of a local build: `BASE_URL=https://saqib-jamil.vercel.app npm test`.

## Custom domain (when you buy one)

1. Buy a domain (e.g. `saqibjamil.com`) from any registrar: Namecheap, Cloudflare, GoDaddy, etc.
2. In Vercel: **Project → Settings → Domains → Add**, enter the domain, and choose to redirect `www` to the bare domain (or the reverse).
3. At your registrar, add the DNS records Vercel shows. Usually that's an `A` record for the bare domain pointing to Vercel's IP, and a `CNAME` for `www` pointing to Vercel's DNS target. Vercel issues HTTPS automatically once the DNS is correct (minutes, up to 48 hours).
4. In Vercel: **Settings → Environment Variables**, change `NEXT_PUBLIC_SITE_URL` to `https://your-domain.com`, then redeploy (**Deployments → ⋯ → Redeploy**) so canonical URLs and the sitemap use the new domain.
5. Update the domain in your resume, LinkedIn and GitHub profile. `saqib-jamil.vercel.app` keeps working too.
