import { site } from "@/content/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    url: site.url,
    image: new URL(site.photo, site.url).toString(),
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    worksFor: { "@type": "Organization", name: "Techelix" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Iqra University" },
    sameAs: [site.links.linkedin, site.links.github],
    knowsLanguage: ["English", "Urdu"],
    knowsAbout: [
      "Software Quality Assurance",
      "Test Automation",
      "Playwright",
      "Appium",
      "API Testing",
      "Postman",
      "Mobile App Testing",
      "CI/CD",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
