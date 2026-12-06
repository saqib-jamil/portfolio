/** Career timeline. Dates and titles match the resume. */

export type Role = {
  company: string;
  title: string;
  period: string;
  current?: boolean;
  projects: string[];
  summary: string;
  responsibilities: string[];
  tools: string[];
};

export const experience: Role[] = [
  {
    company: "Techelix",
    title: "SQA Automation Engineer",
    period: "Apr 2026 — Present",
    current: true,
    projects: ["spark-crm"],
    summary:
      "Test automation, CI/CD integration and security testing for SPARK CRM, a multi-tenant school management platform.",
    responsibilities: [
      "Build and maintain end-to-end Playwright test suites for web applications, including SPARK CRM's role-based workflows for students, parents, teachers and administrators.",
      "Run automated suites in Docker containers to keep test execution consistent and repeatable across environments.",
      "Integrate automated tests into CI/CD pipelines so builds are validated automatically before release.",
      "Perform security testing with OWASP ZAP, scanning the application for vulnerabilities and reporting findings to developers.",
    ],
    tools: ["Playwright", "Docker", "CI/CD", "OWASP ZAP"],
  },
  {
    company: "DevDefy",
    title: "SQA Engineer",
    period: "Aug 2025 — Apr 2026",
    projects: ["motiv", "lss", "rellax"],
    summary:
      "End-to-end QA for three products in sports, logistics and healthcare, across web and native iOS and Android apps.",
    responsibilities: [
      "Tested Motiv (sports management), LSS (logistics) and Rellax (tinnitus management) across web and native iOS and Android apps, covering functional, regression, smoke, sanity and usability testing.",
      "Designed and executed test cases for multi-role workflows, real-time chat, shipment tracking and payment/subscription integrations, verifying data integrity and business rules.",
      "Validated backend behaviour with Postman API tests and SQL queries to confirm service accuracy for web and mobile clients.",
      "Reported and tracked defects in Jira through to closure, with clear reproduction steps and evidence.",
      "Contributed to Appium mobile automation and Playwright web automation, reducing repetitive manual regression effort.",
    ],
    tools: ["Appium", "Playwright", "Postman", "SQL", "Jira"],
  },
  {
    company: "KDYS LAB (Pvt) Ltd",
    title: "Junior SQA Executive",
    period: "May 2025 — Aug 2025",
    projects: ["ndisync"],
    summary:
      "Functional and AI feature testing for NDISync, a disability support and empowerment platform in Australia.",
    responsibilities: [
      "Wrote and executed test cases covering core functionality across web and mobile applications.",
      "Performed functional, regression, smoke and sanity testing on both platforms ahead of releases.",
      "Tested AI features, including a chatbot and profile-based job recommendations, for response accuracy, relevance and consistency across varied inputs and edge cases.",
      "Reported incorrect or inconsistent behaviour and verified fixes within an Agile team.",
    ],
    tools: ["Test case design", "AI / chatbot testing", "Web & mobile"],
  },
];
