/** Freelance services, written for non-technical clients. */

export type Service = {
  title: string;
  plain: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: "Web Application Testing",
    plain:
      "I use your website or web app the way real customers would — across browsers and screen sizes — and find what breaks before they do.",
    includes: ["Functional checks", "Cross-browser", "Responsive layouts"],
  },
  {
    title: "Mobile App Testing",
    plain:
      "Hands-on testing of native iOS and Android apps, including sign-up, payments and the flows your users rely on most.",
    includes: ["iOS & Android", "Real user flows", "Web ↔ app consistency"],
  },
  {
    title: "Manual QA Testing",
    plain:
      "Careful, structured testing by a person — ideal for new features, early-stage products or anything that needs human judgment.",
    includes: ["Exploratory testing", "Smoke & sanity", "Usability feedback"],
  },
  {
    title: "Playwright Automation",
    plain:
      "Automated tests that click through your web app on their own, so you can check critical journeys on every release in minutes.",
    includes: ["End-to-end scripts", "CI/CD ready", "Readable, maintainable code"],
  },
  {
    title: "API Testing with Postman",
    plain:
      "Checks that the services behind your app return the right data and handle bad input safely — the problems users never see until they do.",
    includes: ["Request validation", "Error handling", "Shareable collections"],
  },
  {
    title: "Regression Testing",
    plain:
      "After every change, I confirm that what already worked still works — so fixes and new features don't quietly break something else.",
    includes: ["Release checks", "Regression checklists", "Risk-based scope"],
  },
  {
    title: "Test Case Design",
    plain:
      "Clear, reusable test cases written from your requirements — useful for your team long after the engagement ends.",
    includes: ["Positive & negative cases", "Edge cases", "Traceable to requirements"],
  },
  {
    title: "Bug Reporting & Documentation",
    plain:
      "Every issue documented so a developer can reproduce it on the first try: steps, expected vs actual result, and evidence.",
    includes: ["Jira-ready reports", "Screenshots & recordings", "Severity & priority"],
  },
];

/** How a freelance engagement runs. A description of the process, not a claim about past clients. */
export const engagementSteps = [
  {
    step: "Share your product",
    detail: "Send a link or build and tell me what matters most: a release date, a risky feature or a flow users depend on.",
  },
  {
    step: "Agree the scope",
    detail: "I suggest what to test and how (manual, automated or both) so you know exactly what you're getting before work starts.",
  },
  {
    step: "Test",
    detail: "Structured testing on the agreed browsers and devices, with issues shared as I find them, not only at the end.",
  },
  {
    step: "Report and hand over",
    detail: "A clear summary of what was tested, what failed and what to fix first, plus everything you need to keep testing.",
  },
];

/** What a client keeps at the end of an engagement, depending on the services chosen. */
export const deliverables = [
  "Bug reports with steps to reproduce, expected vs actual result, and screenshots or recordings",
  "Test cases you can reuse for future releases",
  "Playwright scripts in your repository, for automation work",
  "A summary report with priorities for your team",
];
