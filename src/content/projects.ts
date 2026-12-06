/**
 * Case studies.
 * "product" fields describe what the product does.
 * "role", "responsibilities", "approach" and "outcomes" describe my own work.
 * Outcomes are qualitative — no invented metrics.
 */

import { site } from "./site";

export type Project = {
  slug: string;
  name: string;
  /** Used when site.showProductNames is false. */
  anonymousName: string;
  code: string;
  featured: boolean;
  employer: string;
  role: string;
  period: string;
  domain: string;
  platforms: string[];
  summary: string;
  product: {
    overview: string;
    users: string[];
    features: string[];
  };
  responsibilities: string[];
  methods: string[];
  tools: string[];
  challenges: { title: string; detail: string }[];
  /** Simplified "who uses which area" map, shown on the case study page. */
  roleMap?: { features: string[]; roles: { role: string; uses: boolean[] }[] };
  /**
   * Scope of the testing, as countable facts taken from the confirmed product
   * description and responsibilities. Not outcome metrics; nothing estimated.
   */
  scope: { value: string; label: string }[];
  approach: string[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    slug: "spark-crm",
    name: "SPARK CRM",
    anonymousName: "Multi-tenant school management platform",
    code: "CS-01",
    featured: true,
    employer: "Techelix",
    role: "SQA Automation Engineer",
    period: "Apr 2026 — Present",
    domain: "Education technology",
    platforms: ["Web"],
    scope: [
      { value: "4", label: "user roles: students, parents, teachers, administrators" },
      { value: "5", label: "core modules covered by end-to-end journeys" },
      { value: "4", label: "quality layers: E2E automation, Docker, CI/CD gate, security scans" },
    ],
    summary:
      "Playwright automation, Docker-based runs, CI/CD release checks and OWASP ZAP security scanning for a multi-tenant school management platform.",
    product: {
      overview:
        "A multi-tenant school management platform. Each school runs its own instance under its own branding, and the platform connects students, parents, teachers and administrators through centralised student management, attendance, communication, academic activities and administrative workflows.",
      users: ["Students", "Parents", "Teachers", "School administrators"],
      features: [
        "Student management",
        "Attendance",
        "Communication",
        "Academic activities",
        "Administrative workflows",
        "Per-school branding and configuration",
      ],
    },
    responsibilities: [
      "Develop and maintain end-to-end Playwright automation for the web application.",
      "Run automated suites in Docker containers for consistent execution across environments.",
      "Integrate the suites into CI/CD pipelines to validate builds before release.",
      "Perform security testing with OWASP ZAP and report findings to the development team.",
    ],
    methods: [
      "End-to-end automation",
      "Regression testing",
      "Role-based testing",
      "Tenant isolation checks",
      "Security scanning",
    ],
    tools: ["Playwright", "Docker", "CI/CD", "OWASP ZAP"],
    roleMap: {
      features: ["Student records", "Attendance", "Communication", "Academics", "Administration"],
      roles: [
        { role: "Student", uses: [false, true, true, true, false] },
        { role: "Parent", uses: [false, true, true, true, false] },
        { role: "Teacher", uses: [true, true, true, true, false] },
        { role: "Administrator", uses: [true, true, true, true, true] },
      ],
    },
    challenges: [
      {
        title: "Many schools, one platform",
        detail:
          "Every school shares the same platform but must only ever see its own users, data and branding. A defect that crosses that boundary is high-impact and easy to miss when testing from inside a single school.",
      },
      {
        title: "Four roles acting on the same records",
        detail:
          "Students, parents, teachers and administrators all touch attendance, communication and academic records. An action taken by one role has to appear correctly — and only where permitted — for every other role.",
      },
      {
        title: "Regression at release speed",
        detail:
          "With many modules changing between releases, repeating full manual regression for every build is slow and leaves gaps.",
      },
    ],
    approach: [
      "Structured Playwright suites around the journeys that matter most for each role — attendance, communication, student records and administrative workflows.",
      "Designed cross-role scenarios: an action performed as one role, then verified from the perspective of the others.",
      "Included tenant-isolation checks so that users, data and branding stay within their own school.",
      "Ran the suites inside Docker for repeatable results, and wired them into the CI/CD pipeline as a release check.",
      "Scanned the web application with OWASP ZAP and documented findings with evidence for developers.",
    ],
    outcomes: [
      "Critical journeys are validated by automated end-to-end tests before release, rather than relying on manual regression alone.",
      "Test runs behave the same locally and in the pipeline, thanks to containerised execution.",
      "Security scanning is part of the QA process, with findings reported to developers before release.",
    ],
  },
  {
    slug: "motiv",
    name: "Motiv",
    anonymousName: "Sports management platform",
    code: "CS-02",
    featured: true,
    employer: "DevDefy",
    role: "SQA Engineer",
    period: "Aug 2025 — Apr 2026",
    domain: "Sports management",
    platforms: ["Web", "iOS", "Android"],
    scope: [
      { value: "4", label: "user roles: guardian, athlete, coach, head coach" },
      { value: "3", label: "platforms tested: web, iOS and Android" },
      { value: "5", label: "feature areas: teams, events, training, chat, store" },
    ],
    summary:
      "Multi-role testing of a sports management platform for guardians, athletes and coaches across web, iOS and Android, including real-time chat and a store.",
    product: {
      overview:
        "A sports management platform connecting athletes, guardians, coaches and sports organisations. It provides team management, event scheduling, training resources, communication and an integrated sports store through web and mobile applications.",
      users: ["Athletes", "Guardians", "Coaches", "Head coaches", "Sports organisations"],
      features: [
        "Team management",
        "Event scheduling",
        "Training resources",
        "Real-time chat",
        "Integrated sports store",
        "Role-specific experiences",
      ],
    },
    responsibilities: [
      "Performed functional, regression, smoke, sanity and usability testing on web and native iOS and Android apps.",
      "Designed and executed test cases for multi-role flows and real-time chat.",
      "Validated API responses with Postman and data with SQL for web and mobile clients.",
      "Logged and tracked defects in Jira through closure.",
      "Contributed to Appium mobile automation and Playwright web automation.",
    ],
    methods: [
      "Role & permission testing",
      "Cross-platform testing",
      "Functional & regression",
      "API & data validation",
      "Test automation",
    ],
    tools: ["Appium", "Playwright", "Postman", "SQL", "Jira"],
    roleMap: {
      features: ["Teams", "Events", "Training", "Chat", "Store"],
      roles: [
        { role: "Athlete", uses: [false, true, true, true, true] },
        { role: "Guardian", uses: [false, true, false, true, true] },
        { role: "Coach", uses: [true, true, true, true, false] },
        { role: "Head coach", uses: [true, true, true, true, false] },
      ],
    },
    challenges: [
      {
        title: "Four roles with overlapping permissions",
        detail:
          "Guardians act on behalf of athletes, and coaches and head coaches have different levels of control over teams and events. Each role needs exactly the right access — no more, no less.",
      },
      {
        title: "Real-time features across three platforms",
        detail:
          "Chat, events and team updates have to stay in sync whether a user is on the web, an iPhone or an Android device — often at the same time.",
      },
      {
        title: "Commerce inside a community product",
        detail:
          "The integrated store adds purchase flows to an app whose main users include young athletes and their guardians, so correctness and clarity both matter.",
      },
    ],
    approach: [
      "Built a role-by-feature view of the product and designed test cases for each combination that mattered.",
      "Tested chat and event flows with users signed in on different platforms simultaneously, checking delivery, display and state.",
      "Validated the data behind the screens with Postman and SQL, so UI issues could be traced to their source.",
      "Wrote reproducible Jira reports with steps, expected versus actual behavior and evidence, and verified fixes.",
      "Helped automate repeated flows with Appium on mobile and Playwright on web.",
    ],
    outcomes: [
      "Role, permission and cross-platform issues were identified and tracked through to closure.",
      "Regression testing was carried out for each release across web, iOS and Android.",
      "Part of the repetitive regression work moved from manual execution to automation.",
    ],
  },
  {
    slug: "rellax",
    name: "Rellax",
    anonymousName: "Tinnitus management application",
    code: "CS-03",
    featured: true,
    employer: "DevDefy",
    role: "SQA Engineer",
    period: "Aug 2025 — Apr 2026",
    domain: "Health & wellness",
    platforms: ["iOS", "Android", "Web portal"],
    scope: [
      { value: "3", label: "platforms: iOS, Android and the web portal" },
      { value: "5", label: "product features: therapy, assessments, progress, streaks, subscriptions" },
      { value: "3", label: "levels each payment is checked at: UI, API, database" },
    ],
    summary:
      "Validating subscriptions, payments and personalised therapy flows in a tinnitus management app — from the mobile UI down to the API and database.",
    product: {
      overview:
        "A healthcare and wellness application focused on tinnitus management through personalised sound therapy. It offers sound therapy sessions, user assessments, progress tracking, daily streaks and subscription and payment functionality across mobile apps and a web portal.",
      users: ["People managing tinnitus", "Portal users"],
      features: [
        "Personalised sound therapy sessions",
        "User assessments",
        "Progress tracking",
        "Daily streaks",
        "Subscriptions & payments",
        "Web portal",
      ],
    },
    responsibilities: [
      "Performed functional, regression, smoke, sanity and usability testing on the iOS and Android apps and the web portal.",
      "Designed and executed test cases for payment and subscription integrations.",
      "Validated transactions for data integrity and business-rule compliance using Postman and SQL.",
      "Logged and tracked defects in Jira through closure.",
    ],
    methods: [
      "Payment & subscription testing",
      "Data integrity validation",
      "Functional & regression",
      "Boundary testing",
      "Cross-platform consistency",
    ],
    tools: ["Postman", "SQL", "Jira"],
    challenges: [
      {
        title: "Payments that must be exactly right",
        detail:
          "Subscriptions decide what a user can access. A payment that succeeds without unlocking content — or content that stays unlocked without payment — directly affects users and revenue.",
      },
      {
        title: "Time-based behaviour",
        detail:
          "Daily streaks and progress tracking depend on dates and consistent usage, which creates boundary cases around day changes and missed days.",
      },
      {
        title: "Personalisation from assessments",
        detail:
          "Assessment answers shape the therapy a user receives, so input validation and the link between answers and outcomes both need checking.",
      },
    ],
    approach: [
      "Mapped the subscription journey end to end and designed cases for successful, failed and interrupted payments, and for access after subscription changes.",
      "Confirmed each transaction beyond the UI — checking API responses with Postman and stored records with SQL.",
      "Designed boundary scenarios for streaks and progress around day transitions and gaps in usage.",
      "Validated assessment inputs and checked that results led to the expected therapy experience.",
      "Compared behaviour between the mobile apps and the web portal for consistency.",
    ],
    outcomes: [
      "Payment and subscription behaviour was verified at the UI, API and database level before release.",
      "Data integrity and business-rule issues were documented and tracked to closure in Jira.",
      "Consistent behaviour was checked across iOS, Android and the web portal.",
    ],
  },
  {
    slug: "lss",
    name: "LSS",
    anonymousName: "Logistics & shipment tracking system",
    code: "CS-04",
    featured: false,
    employer: "DevDefy",
    role: "SQA Engineer",
    period: "Aug 2025 — Apr 2026",
    domain: "Logistics",
    platforms: ["Web", "Mobile"],
    scope: [
      { value: "3", label: "stakeholder types: companies, drivers, shippers" },
      { value: "4", label: "workflow areas: purchase orders, load requests, tracking, coordination" },
    ],
    summary:
      "Testing multi-party logistics workflows — purchase orders, load requests and shipment tracking — across companies, drivers and shippers.",
    product: {
      overview:
        "A logistics management platform that connects companies, drivers and shippers to streamline shipment operations. It supports purchase order management, load requests, shipment tracking and coordination between stakeholders.",
      users: ["Companies", "Drivers", "Shippers"],
      features: [
        "Purchase order management",
        "Load requests",
        "Shipment tracking",
        "Stakeholder coordination",
      ],
    },
    responsibilities: [
      "Performed functional, regression, smoke and sanity testing on web and mobile clients.",
      "Designed and executed test cases for multi-party flows and tracking.",
      "Validated API responses with Postman and data with SQL.",
      "Logged and tracked defects in Jira through closure.",
    ],
    methods: ["Workflow & state testing", "Negative testing", "API & data validation"],
    tools: ["Postman", "SQL", "Jira"],
    challenges: [
      {
        title: "One shipment, three perspectives",
        detail:
          "A purchase order becomes a load request and then a tracked shipment, and companies, drivers and shippers each need to see the correct status at every step.",
      },
    ],
    approach: [
      "Tested each status transition from every participant's view, including invalid and out-of-order actions.",
      "Checked API responses and stored records to confirm that every party saw consistent data.",
    ],
    outcomes: [
      "Workflow and data-consistency issues were documented with clear reproduction steps and tracked to closure.",
    ],
  },
  {
    slug: "ndisync",
    name: "NDISync",
    anonymousName: "Disability support & empowerment platform",
    code: "CS-05",
    featured: false,
    employer: "KDYS LAB",
    role: "Junior SQA Executive",
    period: "May 2025 — Aug 2025",
    domain: "Disability support",
    platforms: ["Web", "Mobile"],
    scope: [
      { value: "4", label: "core areas: social, messaging, jobs, payroll" },
      { value: "2", label: "AI features highlighted: the chatbot and profile-based job recommendations" },
    ],
    summary:
      "Testing an Australian disability support platform, including AI features such as a chatbot and profile-based job recommendations.",
    product: {
      overview:
        "An integrated platform that empowers people with disabilities across Australia by connecting them with social communities, employment opportunities and essential support services, supporting independent living and improving accessibility.",
      users: ["People with disabilities", "Their communities and support networks"],
      features: [
        "Social networking",
        "Messaging",
        "Job opportunities",
        "Payroll management",
        "AI chatbot",
        "AI job recommendations based on user profiles",
      ],
    },
    responsibilities: [
      "Wrote and executed test cases for core functionality on web and mobile.",
      "Performed functional, regression, smoke and sanity testing ahead of releases.",
      "Tested AI features, including the chatbot and profile-based job recommendations, for accuracy, relevance and consistency.",
      "Reported incorrect behaviour and verified fixes within an Agile team.",
    ],
    methods: ["AI feature testing", "Functional & regression", "Edge-case testing"],
    tools: ["Test case design", "Web & mobile"],
    challenges: [
      {
        title: "Testing AI that doesn't give the same answer twice",
        detail:
          "Chatbot replies and job recommendations can't be checked against one fixed expected result. They have to be judged on relevance, accuracy and consistency across many different inputs and user profiles.",
      },
    ],
    approach: [
      "Designed varied input sets and edge cases for the chatbot, judging responses on accuracy, relevance and consistency.",
      "Checked job recommendations against a range of user profiles to confirm they matched the profile data.",
    ],
    outcomes: [
      "Inconsistent and incorrect AI behaviour was reported with examples, and fixes were verified with the team.",
    ],
  },
];

export function displayName(p: Project) {
  return site.showProductNames ? p.name : p.anonymousName;
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
