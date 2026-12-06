import { test, expect, NOT_FOUND_LOG } from "./fixtures";

const projects = [
  { slug: "spark-crm", name: "SPARK CRM", company: "Techelix" },
  { slug: "motiv", name: "Motiv", company: "DevDefy" },
  { slug: "rellax", name: "Rellax", company: "DevDefy" },
  { slug: "lss", name: "LSS", company: "DevDefy" },
  { slug: "ndisync", name: "NDISync", company: "KDYS LAB" },
];

test.describe("Case study pages", () => {
  for (const p of projects) {
    test(`${p.name} renders every case-study block`, async ({ page }) => {
      await page.goto(`/projects/${p.slug}`);
      await expect(page).toHaveTitle(new RegExp(`${p.name} — QA case study`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.name);
      await expect(page.getByText(p.company, { exact: true })).toBeVisible();
      for (const block of ["The product", "My responsibilities", "Testing challenges", "Approach", "Methods & tools", "Outcomes"]) {
        await expect(page.getByRole("heading", { level: 2, name: block })).toBeVisible();
      }
      await expect(page.getByText(/^Confidentiality:/)).toBeVisible();
    });
  }

  test("project card opens its case study", async ({ page }) => {
    await page.goto("/#work");
    await page.getByTestId("project-card").first().click();
    await expect(page).toHaveURL(/\/projects\/spark-crm$/);
  });

  test("next-case-study link cycles through all projects", async ({ page }) => {
    await page.goto(`/projects/${projects[0].slug}`);
    for (let i = 0; i < projects.length; i++) {
      const next = projects[(i + 1) % projects.length];
      await page.getByRole("link", { name: `Next case study ${next.name}` }).click();
      await expect(page).toHaveURL(new RegExp(`/projects/${next.slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(next.name);
    }
  });

  test.describe("missing project", () => {
    test.use({ allowedConsoleErrors: [NOT_FOUND_LOG] });
  test("unknown project returns the custom 404", async ({ page }) => {
    const res = await page.goto("/projects/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
  });
});

test.describe("404 page", () => {
  test.use({ allowedConsoleErrors: [NOT_FOUND_LOG] });
  test("unknown URL shows the custom 404 with status 404", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
  });
});
