import AxeBuilder from "@axe-core/playwright";
import { test, expect, NOT_FOUND_LOG } from "./fixtures";

const pages = ["/", "/projects/spark-crm", "/this-page-does-not-exist"];

test.describe("Accessibility", () => {
  // Axe results don't vary by engine; one desktop engine is enough.
  test.skip(({ browserName, isMobile }) => browserName !== "chromium" || isMobile, "desktop chromium only");
  // One audited page is the 404 page.
  test.use({ allowedConsoleErrors: [NOT_FOUND_LOG] });
  // A full axe scan of a long page can exceed the default 30s under parallel load.
  test.describe.configure({ timeout: 90_000 });

  for (const theme of ["light", "dark"] as const) {
    for (const path of pages) {
      test(`${path} has no serious violations (${theme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        const serious = results.violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`);
        expect(serious).toEqual([]);
      });
    }
  }

  test("interactive elements are reachable by keyboard", async ({ page }) => {
    await page.goto("/");
    const focused = new Set<string>();
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press("Tab");
      focused.add(await page.evaluate(() => document.activeElement?.textContent?.trim() || document.activeElement?.getAttribute("aria-label") || ""));
    }
    expect([...focused].some((t) => /theme/i.test(t))).toBe(true);
    expect([...focused].some((t) => /View my work/.test(t))).toBe(true);
  });
});

test.describe("Responsive layout", () => {
  test.skip(({ browserName, isMobile }) => browserName !== "chromium" || isMobile, "viewport sweep runs once");

  for (const width of [320, 375, 768, 1024, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ["/", "/projects/motiv"]) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("primary nav switches to the menu button below 1024px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(page.getByTestId("menu-toggle")).toBeHidden();

    await page.setViewportSize({ width: 800, height: 900 });
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
    await expect(page.getByTestId("menu-toggle")).toBeVisible();
  });
});
