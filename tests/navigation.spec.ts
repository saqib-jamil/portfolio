import { test, expect } from "./fixtures";

const sections = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Work", "work"],
  ["Services", "services"],
  ["Contact", "contact"],
] as const;

/** The primary nav shows at ≥1024px; below that, the menu button takes over. */
const wideViewport = ({ viewport }: { viewport: { width: number } | null }) => (viewport?.width ?? 0) >= 1024;

test.describe("Desktop navigation", () => {
  test.skip(({ viewport }) => !wideViewport({ viewport }), "needs the ≥1024px layout");

  for (const [label, id] of sections) {
    test(`"${label}" scrolls to its section`, async ({ page }) => {
      await page.goto("/");
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    });
  }

  test("logo returns to the homepage from a case study", async ({ page }) => {
    await page.goto("/projects/motiv");
    await page.getByRole("link", { name: "Saqib Jamil", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("skip link moves focus to main content", async ({ page, browserName }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: "Skip to content" });
    if (browserName === "webkit") {
      // Safari only tabs to links when "Press Tab to highlight each item" is enabled.
      await skip.focus();
    } else {
      await page.keyboard.press("Tab");
    }
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await skip.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test.describe("Mobile navigation", () => {
  test.skip(({ viewport }) => wideViewport({ viewport }), "needs the <1024px layout");

  test("menu opens, navigates and closes", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();

    const toggle = page.getByTestId("menu-toggle");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: /Experience/ }).click();

    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator("#experience")).toBeInViewport();
  });

  test("Escape closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("menu-toggle").click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  });
});
