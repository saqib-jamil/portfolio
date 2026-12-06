import { test, expect } from "./fixtures";

test.describe("Links", () => {
  test("every internal link resolves", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href]").evaluateAll((as) =>
      as.map((a) => a.getAttribute("href")!).filter((h) => h.startsWith("/")),
    );
    const unique = [...new Set(hrefs.map((h) => h.split("#")[0] || "/"))];
    expect(unique.length).toBeGreaterThan(3);
    for (const path of unique) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });

  test("in-page anchors point at existing elements", async ({ page }) => {
    await page.goto("/");
    const ids = await page.locator('a[href^="/#"], a[href^="#"]').evaluateAll((as) =>
      as.map((a) => a.getAttribute("href")!.split("#")[1]),
    );
    for (const id of new Set(ids)) {
      await expect(page.locator(`[id="${id}"]`), `#${id}`).toHaveCount(1);
    }
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/");
    const external = page.locator('a[href^="http"]');
    const count = await external.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const link = external.nth(i);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });

  test("profile links point to the right accounts", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="https://www.linkedin.com/in/saqibjameel"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://github.com/saqib-jamil"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:saqibjameel276@gmail.com"]').first()).toBeAttached();
  });
});
