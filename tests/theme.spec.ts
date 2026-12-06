import { test, expect } from "./fixtures";

const theme = (page: import("@playwright/test").Page) =>
  page.evaluate(() => document.documentElement.dataset.theme);

test.describe("Theme", () => {
  test("follows the OS preference on first visit", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await theme(page)).toBe("dark");

    await page.emulateMedia({ colorScheme: "light" });
    await page.reload();
    expect(await theme(page)).toBe("light");
  });

  test("toggle switches theme and persists across reloads", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const bgLight = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    await page.getByTestId("theme-toggle").click();
    expect(await theme(page)).toBe("dark");
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
      .not.toBe(bgLight);

    await page.reload();
    expect(await theme(page)).toBe("dark");

    await page.getByTestId("theme-toggle").click();
    expect(await theme(page)).toBe("light");
  });
});
