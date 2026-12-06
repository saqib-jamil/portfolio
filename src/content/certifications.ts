/** Certifications and education. `status` separates completed from in-progress. */

export type Credential = {
  title: string;
  issuer: string;
  status: "completed" | "pending";
  note?: string;
};

export const certifications: Credential[] = [
  {
    title: "ISTQB Certified Tester — Foundation Level (CTFL)",
    issuer: "ISTQB",
    status: "pending",
    note: "Exam completed — result pending",
  },
  { title: "QA Fundamentals", issuer: "10Pearls University", status: "completed" },
  { title: "API Testing with Postman", issuer: "10Pearls University", status: "completed" },
  { title: "Performance Testing with JMeter", issuer: "10Pearls University", status: "completed" },
  {
    title: "Automation with Selenium WebDriver and TestNG",
    issuer: "10Pearls University",
    status: "completed",
  },
];

export const education = {
  degree: "BS Computer Science",
  institution: "Iqra University",
  period: "2021 — 2025",
};
