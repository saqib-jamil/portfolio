# QA Test Report — Saqib Jamil Portfolio

| | |
|---|---|
| **Build under test** | Production build (`next build` → `next start`), Next.js 16.5 |
| **Test tool** | Playwright 1.x + axe-core (WCAG 2.1 A/AA rules) |
| **Date** | 6 December 2026 |
| **Final result** | **501 passed, 0 failed, 0 flaky** (307 intentionally skipped, see §6) |

---

## 1. Scope

| Area | What was tested |
|---|---|
| Rendering | Homepage sections, 5 case studies, custom 404, images load, no failed network requests |
| Navigation | Desktop nav to every section, logo link, skip link, mobile menu (open, navigate, close, Escape) |
| Interactions | Theme toggle (OS default, toggle, persistence, screen-reader state), case-study "test steps", reading progress, sticky labels, hero spec-sheet animation |
| Forms | Contact form: required fields, invalid email, error clearing, keyboard (Enter) submission, pre-filled email output |
| Resume | PDF served with correct type, download file name, size, one consistent path |
| Links | Every internal link returns 200, in-page anchors exist, external links open safely, GitHub profile resolves |
| Accessibility | axe-core WCAG 2.1 AA on all 6 pages in light and dark, plus phone and tablet viewports; heading order; alt text; language; focus rings; keyboard reachability; touch-target size (WCAG 2.2 SC 2.5.8) |
| Responsive | No horizontal overflow from 320px to 1440px; nav switches at 1024px |
| SEO | Unique titles and descriptions, Open Graph tags and image, JSON-LD, sitemap, robots.txt, single h1 |
| Console | Every test fails on any browser console error or uncaught exception |

## 2. Test environment

| Profile | Device / engine | Viewport |
|---|---|---|
| chromium | Desktop Chrome | 1280×720 |
| firefox | Desktop Firefox | 1280×720 |
| webkit | Desktop Safari | 1280×720 |
| mobile-chrome | Pixel 7 (Chromium) | 412×839 |
| mobile-safari | iPhone 14 (WebKit) | 390×664 |
| tablet-chrome | Galaxy Tab S4 (Chromium) | 712×1138 |
| tablet-safari | iPad gen 7 portrait (WebKit) | 810×1080 |
| tablet-landscape | iPad gen 7 landscape (WebKit) | 1080×810 |

Host: Windows 10, Node 25.8. Suite: 11 spec files, 101 test cases × 8 profiles.

## 3. Results summary

### First audit run (before fixes)

| Passed | Failed | Flaky | Skipped |
|---|---|---|---|
| 452 | **46** | 3 | 307 |

### Final run (after fixes)

| Profile | Passed | Failed | Flaky | Skipped |
|---|---|---|---|---|
| chromium | 95 | 0 | 0 | 6 |
| firefox | 61 | 0 | 0 | 40 |
| webkit | 59 | 0 | 0 | 42 |
| mobile-chrome | 60 | 0 | 0 | 41 |
| mobile-safari | 54 | 0 | 0 | 47 |
| tablet-chrome | 60 | 0 | 0 | 41 |
| tablet-safari | 54 | 0 | 0 | 47 |
| tablet-landscape | 58 | 0 | 0 | 43 |
| **Total** | **501** | **0** | **0** | **307** |

Total duration: 11 min 46 s.

## 4. Defects found and fixed

| ID | Severity | Defect | Where | Root cause | Fix | Verified by |
|---|---|---|---|---|---|---|
| D-01 | High (a11y) | Logo link's accessible name ("Saqib Jamil — home") didn't match its visible text, failing WCAG 2.5.3 *Label in Name*. Voice-control users couldn't activate it by saying what they see. | All pages, all viewports | `aria-label` overrode the visible text | Removed `aria-label`; the name now comes from the visible "Saqib Jamil" (screen-reader-only on phones) | axe on all pages, both themes |
| D-02 | Medium (a11y) | Closing the mobile menu with Escape lost keyboard focus (it fell to the page body). | Phones and tablets | Menu unmounted without restoring focus | Focus returns to the menu button on Escape | `Escape returns focus to the menu button` |
| D-03 | Medium (a11y) | With the full-screen mobile menu open, keyboard and screen-reader users could still reach page content hidden behind it. | Phones and tablets | Background not inert | `main` and `footer` get `inert` while the menu is open | `page content behind the open menu is not reachable` |
| D-04 | Medium (a11y) | Touch targets smaller than 24×24px (WCAG 2.2 SC 2.5.8): Experience project links (17px tall), footer links (17px), footer email (20px), case-study "All work" (20px). | Phones, tablets | Plain text links with no minimum height | `inline-flex min-h-6` on those links | `interactive targets are at least 24×24px` |
| D-05 | Medium (a11y) | Theme toggle didn't expose its on/off state, so screen readers couldn't tell whether dark mode was on. | All | No `aria-pressed` | `aria-pressed` driven by the live `data-theme` via `useSyncExternalStore` | `theme toggle exposes its state` |
| D-06 | Medium (a11y) | On phones the role-map table scrolls horizontally, but keyboard users couldn't reach the scroll area (axe `scrollable-region-focusable`). | Case studies with role maps, phones | Scroll container not focusable | Made it a labelled, focusable region (`role="region"`, `tabIndex={0}`) | axe on mobile Chrome, both themes |
| D-07 | Medium (functional) | After reloading in dark mode, a fast click on the theme toggle could switch to dark again instead of light. Reproduced 1 in 8 runs on Safari. | All, most visible on WebKit | The click handler used the rendered value, which can still be the server default right after hydration | Handler reads the live `data-theme` at click time | Theme tests repeated 10× on Chrome, Safari and iOS Safari with retries off: **90 / 90 passed** |

Fixed earlier in the project (part 3 and earlier QA rounds), listed for completeness:
- unknown project URLs returning HTTP 200 before 404 (soft 404)
- contact form losing text typed before the page finished loading (Safari)
- three colour-contrast failures
- role-map page overflow on phones

## 5. Test and environment issues (not site defects)

| Issue | Finding | Action |
|---|---|---|
| Tablet-landscape navigation tests chose the mobile path | An iPad in landscape is 1080px wide and shows the desktop nav, but tests picked desktop vs mobile by device type | Tests now choose by viewport width (≥1024px = desktop nav) |
| Skip link flagged as a 1×1px touch target | It's visually hidden until focused, then becomes a full-size button | Touch-target check skips visually hidden elements |
| Occasional page-load timeouts on WebKit under full parallel load | Two mobile-Safari tests timed out once in one run. Each passed **20 / 20** when repeated alone with retries off. Not reproducible as a site defect. | One automatic retry kept; retried passes are reported as "flaky". The final run had 0. |
| One request reset (`ECONNRESET`) on the resume PDF | Happened once under parallel load on the local server; not reproduced | Same as above |

## 6. Why 307 tests are skipped

Skips are intentional and declared in the tests:
- **Engine-independent checks run once:** axe scans, heading order, unique titles and the viewport sweep run on desktop Chromium. Phone and tablet Chromium also scan a sample of pages.
- **Layout-specific tests run only where that layout exists:** desktop-nav tests run at ≥1024px; mobile-menu, touch-target and menu-focus tests run below 1024px or on touch devices.
- **Browser limits:** Safari doesn't Tab to links by default, so the Tab-based focus-ring test skips WebKit. WebKit shows PDFs inline instead of firing a download event, so the download-filename test skips WebKit; the PDF is still verified by a direct request.
- **One network check:** the GitHub link check runs once, on desktop Chromium.

## 7. Not covered by automation

- **LinkedIn link:** LinkedIn blocks automated requests (HTTP 999), so the URL is verified only by format. Check it manually once.
- **Email app opening:** test browsers have no email app, so the tests verify the generated `mailto:` link (recipient, subject, body) instead.
- **Real devices:** profiles are Playwright device emulations, not physical phones or tablets.
- **Screen readers:** semantics were checked with axe and ARIA assertions, not with NVDA, JAWS or VoiceOver.

## 8. How to reproduce

```bash
npm run build
npm test                # all 8 profiles
npm run test:report     # HTML report with traces and screenshots
```

Raw results: `reports/final-2.json` (final run), `reports/results.json` (first audit run).
