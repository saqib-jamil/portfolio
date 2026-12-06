import { test, expect } from "./fixtures";
import { site } from "../src/content/site";

/** Design-system refinements R1–R7. */

test.describe("R1 · Role × feature maps", () => {
  test.skip(!site.showRoleMaps, "role maps are switched off in site.ts until confirmed");
  test("SPARK CRM shows an accessible role map", async ({ page }) => {
    await page.goto("/projects/spark-crm");
    const map = page.getByTestId("role-map");
    await expect(map).toBeVisible();
    await expect(map.getByRole("table")).toHaveAccessibleName(/user roles/);
    await expect(map.getByRole("rowheader")).toHaveText(["Student", "Parent", "Teacher", "Administrator"]);
  });

  test("single-audience products have no role map", async ({ page }) => {
    await page.goto("/projects/rellax");
    await expect(page.getByTestId("role-map")).toHaveCount(0);
  });
});

test.describe("R2 · Case-study test steps", () => {
  test("is visible on desktop and ticks steps while scrolling", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/projects/motiv");
    const toc = page.getByTestId("case-toc");
    await expect(toc).toBeVisible();
    await expect(toc.getByRole("link")).toHaveCount(6);
    await expect(toc.getByRole("link", { name: /The product/ })).toHaveAttribute("aria-current", "step");

    await page.locator("#outcomes").scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 4000);
    await expect(toc.getByRole("link", { name: /Outcomes/ })).toHaveAttribute("aria-current", "step");
    await expect(toc.getByRole("link", { name: /The product/ })).toHaveAttribute("data-state", "done");
  });

  test("links jump to their block", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/projects/spark-crm");
    await page.getByTestId("case-toc").getByRole("link", { name: /Approach/ }).click();
    await expect(page).toHaveURL(/#approach$/);
    await expect(page.locator("#approach")).toBeInViewport();
  });

  test("is hidden on small screens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/spark-crm");
    await expect(page.getByTestId("case-toc")).toBeHidden();
  });
});

test.describe("R3 · Experience timeline", () => {
  test("has one node per role and marks only the current one", async ({ page }) => {
    await page.goto("/");
    const timeline = page.getByTestId("timeline");
    await expect(timeline.locator(":scope > li")).toHaveCount(3);
    await expect(timeline.locator('[data-current="true"]')).toHaveCount(1);
  });
});

test.describe("R4 · Reading progress", () => {
  test("grows as the page scrolls", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByTestId("scroll-progress");
    const scale = () => bar.evaluate((el) => (el as HTMLElement).style.transform);
    expect(await scale()).toBe("scaleX(0)");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
    await expect.poll(scale).toMatch(/scaleX\(0\.[1-9]/);
  });
});

test.describe("R5 · Sticky section labels", () => {
  test("label stays pinned while its section scrolls on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const section = page.locator("#experience");
    const label = section.getByTestId("section-label");
    // Scroll to roughly the middle of the (long) Experience section.
    await section.evaluate((el) => {
      const r = el.getBoundingClientRect();
      window.scrollTo(0, window.scrollY + r.top + r.height / 2);
    });
    await expect(label).toBeInViewport();
    const top = await label.evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(80);
    expect(top).toBeLessThan(140);
  });
});

test.describe("R6 · Closing statement", () => {
  for (const path of ["/", "/projects/lss"]) {
    test(`appears in the footer on ${path}`, async ({ page }) => {
      await page.goto(path);
      const footer = page.getByRole("contentinfo");
      await expect(footer.getByTestId("closing-statement")).toHaveText("Let's ship something reliable.");
      await expect(footer.getByRole("link", { name: /saqibjameel276@gmail\.com/ })).toHaveAttribute(
        "href",
        "mailto:saqibjameel276@gmail.com",
      );
    });
  }
});

test.describe("R7 · Skills in workflow order", () => {
  test("stages follow Plan → Test → Automate → Validate → Run in CI → Report", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("skill-workflow").getByRole("heading", { level: 3 })).toHaveText([
      "Plan",
      "Test",
      "Automate",
      "Validate",
      "Run in CI",
      "Report",
    ]);
  });
});
