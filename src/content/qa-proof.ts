/**
 * "How this site is tested" — real figures from the site's own Playwright suite.
 * Update these after a full run (see QA-TEST-REPORT.md and reports/*.json).
 */

export const qaProof = {
  runDate: "6 December 2026",
  stats: [
    { value: "121", label: "automated test cases" },
    { value: "8", label: "browser and device profiles: desktop, phone and tablet" },
    { value: "591", label: "passing runs in the latest full run, with 0 failures" },
    { value: "7", label: "defects found and fixed in the latest audit" },
  ],
  covers: [
    "Navigation, forms and resume download",
    "Accessibility checks (WCAG 2.1 AA) on every page, light and dark",
    "Touch-target size and keyboard focus",
    "Layout from 320px to 1440px",
    "SEO metadata, sitemap and structured data",
    "Any browser console error fails the run",
  ],
  defects: [
    "Closing the mobile menu with Escape lost keyboard focus",
    "A fast click on the theme toggle after a reload could switch it the wrong way",
    "Unknown project URLs returned HTTP 200 instead of 404",
  ],
  /**
   * Set to the public repository URL once it exists. Until then the link points to
   * the GitHub profile and is labelled honestly as such.
   */
  repoUrl: "https://github.com/saqib-jamil/portfolio/tree/main/tests" as string | undefined,
};
