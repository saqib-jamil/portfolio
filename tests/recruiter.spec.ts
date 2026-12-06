import { test, expect } from "./fixtures";
import { experienceLabel } from "../src/content/site";

/** Part 5 recruiter-review improvements. */

test.describe("Recruiter review · #1 section order", () => {
  test("homepage leads with experience and work", async ({ page }) => {
    await page.goto("/");
    const ids = await page.locator("main > section[id]").evaluateAll((s) => s.map((e) => e.id));
    expect(ids).toEqual(["top", "experience", "work", "testing", "skills", "about", "credentials", "services", "contact"]);
  });
});

test.describe("Recruiter review · #2 hero actions on the first screen", () => {
  for (const vp of [
    { name: "laptop", width: 1280, height: 720 },
    { name: "small laptop", width: 1366, height: 680 },
    { name: "phone", width: 390, height: 664 },
    { name: "small phone", width: 360, height: 640 },
  ]) {
    test(`"View my work" is visible without scrolling on a ${vp.name} (${vp.width}×${vp.height})`, async ({ page, browserName, isMobile }) => {
      test.skip(browserName !== "chromium" || isMobile, "viewport sweep runs once");
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      const box = await page.getByRole("link", { name: "View my work" }).boundingBox();
      expect(box!.y + box!.height).toBeLessThanOrEqual(vp.height);
    });
  }
});

test.describe("Recruiter review · #3 testing proof", () => {
  test("shows the suite's figures, both lists and a GitHub link", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#testing");
    const stats = page.getByTestId("qa-stats");
    await expect(stats.locator("dd")).toHaveCount(4);
    const { qaProof } = await import("../src/content/qa-proof");
    await expect(stats).toContainText(qaProof.stats[0].value);
    await expect(section.getByRole("heading", { name: "What every run checks" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "Bugs found and fixed during testing" })).toBeVisible();
    await expect(section.locator("pre")).toHaveCount(0);

    const link = page.getByTestId("qa-github");
    await expect(link).toHaveAttribute("href", /^https:\/\/github\.com\/saqib-jamil/);
    await expect(link).toHaveAttribute("target", "_blank");
  });

  test("link label is honest about where it goes", async ({ page }) => {
    const { qaProof } = await import("../src/content/qa-proof");
    await page.goto("/");
    const link = page.getByTestId("qa-github");
    if (qaProof.repoUrl) {
      await expect(link).toContainText("View the full test suite on GitHub");
      await expect(link).toHaveAttribute("href", qaProof.repoUrl);
    } else {
      await expect(link).toContainText("See my work on GitHub");
      await expect(link).toHaveAttribute("href", "https://github.com/saqib-jamil");
    }
  });
});

test.describe("Recruiter review · #4 core stack", () => {
  test("core tools are listed and highlighted", async ({ page }) => {
    await page.goto("/");
    const core = page.getByTestId("core-stack");
    await expect(core.getByRole("listitem")).toHaveCount(7);
    await expect(core).toContainText("Playwright");
    expect(await page.locator('#skills [data-core="true"]').count()).toBeGreaterThan(7);
  });
});

test.describe("Recruiter review · #5 copy email", () => {
  test("copies the address and confirms", async ({ page, context, browserName }) => {
    test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only in Playwright");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/#contact");
    await page.getByTestId("copy-email").click();
    await expect(page.getByText("Copied to clipboard")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("saqibjameel276@gmail.com");
  });
});

test.describe("Recruiter review · #7 experience label", () => {
  test("rounds down to the half year and never overstates", () => {
    expect(experienceLabel(new Date("2025-11-15T00:00:00Z"))).toBe("6+ months");
    expect(experienceLabel(new Date("2026-05-01T00:00:00Z"))).toBe("1+ years");
    expect(experienceLabel(new Date("2026-12-06T00:00:00Z"))).toBe("1.5+ years");
    expect(experienceLabel(new Date("2027-04-30T00:00:00Z"))).toBe("1.5+ years");
    expect(experienceLabel(new Date("2027-05-01T00:00:00Z"))).toBe("2+ years");
  });
});

test.describe("Recruiter review · #8 scope numbers", () => {
  for (const slug of ["spark-crm", "motiv", "rellax", "lss", "ndisync"]) {
    test(`${slug} shows scope at a glance`, async ({ page }) => {
      await page.goto(`/projects/${slug}`);
      const scope = page.getByTestId("scope");
      await expect(scope.getByRole("heading", { name: "Scope at a glance" })).toBeVisible();
      expect(await scope.getByRole("listitem").count()).toBeGreaterThanOrEqual(2);
    });
  }
});
