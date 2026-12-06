/**
 * Core profile and site settings.
 * Edit this file to update personal details, links and SEO copy.
 */

/** First day of professional QA work (KDYS LAB). Experience is calculated from this. */
export const CAREER_START = new Date("2025-05-01T00:00:00Z");

/**
 * "1.5+ years", "2+ years", … rounded down to the half year, so it never overstates.
 * Calculated at build time; every deploy refreshes it.
 */
export function experienceLabel(now: Date = new Date()) {
  const months =
    (now.getUTCFullYear() - CAREER_START.getUTCFullYear()) * 12 + (now.getUTCMonth() - CAREER_START.getUTCMonth());
  if (months < 12) return `${Math.max(months, 1)}+ months`;
  const years = Math.floor(months / 6) / 2;
  return `${Number.isInteger(years) ? years : years.toFixed(1)}+ years`;
}

const EXPERIENCE = experienceLabel();

export const site = {
  /** Set NEXT_PUBLIC_SITE_URL in Vercel once a domain is connected. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saqib-jamil.vercel.app",

  name: "Saqib Jamil",
  title: "SQA Automation Engineer",
  location: "Karachi, Pakistan",
  experience: EXPERIENCE,

  /** Kept short so the hero's buttons stay on the first screen. The full story lives in About. */
  intro: `${EXPERIENCE} testing web and native iOS and Android apps: Playwright automation in CI/CD, API testing with Postman, SQL data checks and OWASP ZAP security scans.`,

  /** Shown as a short status line in the hero. */
  status: "Open to full-time and part-time roles, remote or with relocation",

  /** "Working together" details in the Contact section. */
  availability: [
    { label: "Engagement", value: "Full-time or part-time" },
    { label: "Location", value: "Based in Karachi, open to relocation" },
    { label: "Time zones", value: "Flexible across time zones" },
    { label: "Notice period", value: "30 days" },
    { label: "Languages", value: "English, Urdu" },
  ],

  email: "saqibjameel276@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/saqibjameel",
    github: "https://github.com/saqib-jamil",
  },

  /** Replace the PDF at this path to update the resume — no code changes needed. */
  resumePath: "/resume/Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf",
  resumeFileName: "Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf",

  photo: "/images/saqib-jamil.jpg",

  /**
   * Set to false to replace product names (SPARK CRM, Motiv, …) with
   * neutral descriptions across the whole site.
   */
  showProductNames: true,

  /**
   * Role × feature diagrams on case studies (simplified views of who uses
   * which area of each product). Set to false to hide them.
   */
  showRoleMaps: false, // hidden until the role-to-feature access is confirmed

  seo: {
    // ≤ 60 characters so search results don't truncate it.
    title: "Saqib Jamil — SQA Automation Engineer, Playwright & API",
    // ≤ 160 characters so search results show it whole.
    description: `SQA Automation Engineer with ${EXPERIENCE} testing web and iOS/Android apps: Playwright automation, API testing with Postman, CI/CD. Open to remote roles.`,
    keywords: [
      "SQA Engineer",
      "QA Automation Engineer",
      "Software Tester",
      "Playwright Automation Engineer",
      "API Testing Engineer",
      "Remote QA Engineer",
      "Mobile App Testing",
    ],
  },
} as const;

/** Ordered the way recruiters scan: roles, proof, skills, then the person. */
export const nav = [
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
] as const;

export const about = {
  paragraphs: [
    `I'm an SQA Automation Engineer based in Karachi, Pakistan, with ${EXPERIENCE} of professional experience testing web applications and native iOS and Android apps. I've worked on five products across education technology, sports management, logistics, health and wellness, and disability support — most of them multi-role systems where different users act on the same data, which is where many serious defects hide.`,
    "My career has moved steadily from manual depth to automation: test case design, release testing and AI feature validation at KDYS LAB; end-to-end web and mobile testing with Postman API checks and SQL data validation at DevDefy; and now Playwright automation running in Docker and CI/CD pipelines, alongside OWASP ZAP security testing, at Techelix.",
    "I work within Agile/Scrum teams across the full SDLC and STLC — from requirement analysis and test planning through test design, execution, defect tracking in Jira and release validation.",
  ],
  principles: [
    {
      title: "Understand the product before testing it",
      body: "Good tests come from knowing who uses a system and why. I map roles, permissions and data flow first, then design cases around the journeys that matter most.",
    },
    {
      title: "Manual and automated, each where it fits",
      body: "Exploration finds the unexpected; automation guards what must never break. I use manual testing for judgment and new features, and automation for stable, repeated regression.",
    },
    {
      title: "Test beneath the interface",
      body: "A screen can look right while the data is wrong. I validate APIs with Postman and data with SQL so issues are caught at their source, not only where they surface.",
    },
    {
      title: "Defects that developers can act on",
      body: "Every bug report should be reproducible on the first try: clear steps, expected versus actual behavior, environment and evidence — tracked through to closure.",
    },
  ],
};
