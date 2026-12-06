import { test, expect } from "./fixtures";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders the hero with name, title and CTAs", async ({ page }) => {
    await expect(page).toHaveTitle(/Saqib Jamil — SQA Automation Engineer/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Saqib\s*Jamil/);
    await expect(page.getByText("SQA Automation Engineer, Karachi, Pakistan")).toBeVisible();
    await expect(page.getByRole("link", { name: "View my work" })).toBeVisible();
    await expect(page.getByTestId("hero-resume")).toBeVisible();
  });

  test("hero spec sheet finishes its run with every check passed", async ({ page }) => {
    const sheet = page.getByTestId("spec-sheet");
    await expect(sheet.locator("dl > div")).toHaveCount(7);
    await expect(sheet.getByText("✓ 7 passed")).toBeVisible();
  });

  test("has every main section with a heading", async ({ page }) => {
    for (const id of ["experience", "work", "testing", "skills", "about", "credentials", "services", "contact"]) {
      const section = page.locator(`section#${id}`);
      await expect(section, `section #${id}`).toHaveCount(1);
      await expect(section.getByRole("heading", { level: 2 })).toBeVisible();
    }
  });

  test("lists all three employers in the experience timeline", async ({ page }) => {
    const exp = page.locator("#experience");
    for (const company of ["Techelix", "DevDefy", "KDYS LAB (Pvt) Ltd"]) {
      await expect(exp.getByRole("heading", { name: company })).toBeVisible();
    }
    await expect(exp.getByText("Current role")).toHaveCount(1);
  });

  test("shows five project cards (three featured)", async ({ page }) => {
    await expect(page.getByTestId("project-card")).toHaveCount(5);
  });

  test("shows availability, notice period and languages", async ({ page }) => {
    await expect(page.getByText("Open to full-time and part-time roles, remote or with relocation")).toBeVisible();
    const contact = page.locator("#contact");
    await expect(contact.getByText("30 days")).toBeVisible();
    await expect(contact.getByText("English, Urdu")).toBeVisible();
    await expect(contact.getByText("Based in Karachi, open to relocation")).toBeVisible();
  });

  test("shows ISTQB as pending, not certified", async ({ page }) => {
    await expect(page.getByText("Exam completed — result pending").first()).toBeVisible();
  });

  test("never describes SPARK CRM as white-label", async ({ page }) => {
    await expect(page.locator("body")).not.toContainText(/white[- ]label/i);
  });

  test("all images load", async ({ page }) => {
    const images = page.locator("img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
          message: `image ${await img.getAttribute("src")} should load`,
        })
        .toBe(true);
    }
  });

  test("has no failed network requests", async ({ page }) => {
    const failed: string[] = [];
    page.on("response", (r) => {
      if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
    });
    page.on("requestfailed", (r) => {
      // Link prefetches cancelled by the reload itself are not broken requests.
      if (/_rsc=/.test(r.url()) && /abort|cancel/i.test(r.failure()?.errorText ?? "")) return;
      failed.push(`FAILED ${r.url()} (${r.failure()?.errorText})`);
    });
    await page.reload();
    await page.waitForLoadState("networkidle");
    expect(failed).toEqual([]);
  });
});
