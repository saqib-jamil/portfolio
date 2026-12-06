/**
 * Skills, ordered by the testing workflow: Plan → Test → Automate → Validate → Run in CI → Report.
 * Everything in `workflow` has been used in professional work.
 * Put anything still being learned in `learning` instead.
 */

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type Stage = {
  stage: string;
  summary: string;
  groups: SkillGroup[];
};

/**
 * The tools used most, and most recently, in day-to-day work. Highlighted so a
 * long list doesn't hide what the core strengths are. Everything else is "also used".
 */
export const core = ["Playwright", "Appium", "Postman", "SQL", "Jira", "Docker", "CI/CD pipelines"];

export const workflow: Stage[] = [
  {
    stage: "Plan",
    summary: "Understand the product and decide what to test.",
    groups: [
      {
        title: "Planning & Process",
        description: "How testing is scoped and organised.",
        items: ["Requirement analysis", "Test planning", "Test case design", "SDLC & STLC", "Agile / Scrum"],
      },
    ],
  },
  {
    stage: "Test",
    summary: "Exercise the product the way real users will.",
    groups: [
      {
        title: "Manual Testing",
        description: "Judgment-driven testing for new features and real user behaviour.",
        items: [
          "Functional",
          "Regression",
          "Integration",
          "System",
          "Smoke & sanity",
          "Usability",
          "Exploratory",
          "AI / chatbot testing",
        ],
      },
      {
        title: "Mobile Testing",
        description: "Native apps on both major platforms.",
        items: ["iOS (native)", "Android (native)", "Web ↔ mobile consistency"],
      },
    ],
  },
  {
    stage: "Automate",
    summary: "Turn stable, repeated checks into code.",
    groups: [
      {
        title: "Testing Frameworks",
        description: "Frameworks used in professional projects.",
        items: ["Playwright", "Cypress", "Selenium WebDriver", "TestNG", "Appium", "Detox"],
      },
      {
        title: "Automation Testing",
        description: "Repeatable checks for journeys that must not break.",
        items: ["End-to-end web automation", "Mobile automation", "Automated regression suites"],
      },
    ],
  },
  {
    stage: "Validate",
    summary: "Check what happens beneath the interface.",
    groups: [
      {
        title: "API & Data Testing",
        description: "Services and stored data, not just screens.",
        items: ["Postman", "Request / response validation", "SQL data validation"],
      },
      {
        title: "Performance & Security",
        description: "Quality beyond functional correctness.",
        items: ["OWASP ZAP", "JMeter"],
      },
    ],
  },
  {
    stage: "Run in CI",
    summary: "Run tests where builds are made.",
    groups: [
      {
        title: "CI/CD & Development",
        description: "Pipelines, containers and code.",
        items: ["GitHub Actions", "CI/CD pipelines", "Docker", "Git", "GitHub", "JavaScript", "Java", "Python"],
      },
    ],
  },
  {
    stage: "Report",
    summary: "Make every finding easy to act on.",
    groups: [
      {
        title: "Reporting & Tracking",
        description: "Defects documented and followed through to closure.",
        items: ["Jira", "TestWorthy", "Defect reporting", "Bug reproduction & evidence"],
      },
    ],
  },
];

export const learning = ["ISTQB Foundation Level — exam completed, result pending"];
