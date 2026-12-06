import AxeBuilder from "@axe-core/playwright";
import { test, expect, NOT_FOUND_LOG } from "./fixtures";

/**
 * Part 4 audit: checks the original suite did not cover.
 * Every page, every theme, every viewport class.
 */

const PAGES = ["/", "/projects/spark-crm", "/projects/motiv", "/projects/rellax", "/projects/lss", "/projects/ndisync"];
const desktopChromium = ({ browserName, isMobile }: { browserName: string; isMobile: boolean }) =>
  browserName === "chromium" && !isMobile;

/* ------------------------------------------------------------------ */
/* Accessibility — every page, both themes, plus touch viewports       */
/* ------------------------------------------------------------------ */
test.describe("Audit · accessibility on every page", () => {
  test.describe.configure({ timeout: 90_000 });

  for (const theme of ["light", "dark"] as const) {
    for (const path of PAGES) {
      test(`${path} (${theme}) has no WCAG 2.1 AA violations`, async ({ page, browserName, isMobile }) => {
        // Desktop Chromium audits every page; phones and tablets audit the homepage and one case study.
        test.skip(browserName !== "chromium", "axe runs in Chromium-based projects");
        test.skip(isMobile && !["/", "/projects/spark-crm"].includes(path), "touch viewports audit a sample");
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        const issues = results.violations.map(
          (v) => `[${v.impact}] ${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`,
        );
        expect(issues).toEqual([]);
      });
    }
  }
});

/* ------------------------------------------------------------------ */
/* Document structure                                                   */
/* ------------------------------------------------------------------ */
test.describe("Audit · document structure", () => {
  test.skip(({ browserName, isMobile }) => !desktopChromium({ browserName, isMobile }), "structure is engine-independent");

  for (const path of PAGES) {
    test(`${path} headings never skip a level`, async ({ page }) => {
      await page.goto(path);
      const levels = await page.locator("h1, h2, h3, h4, h5, h6").evaluateAll((hs) =>
        hs.filter((h) => (h as HTMLElement).offsetParent !== null || h.closest("[aria-hidden]") === null).map((h) => Number(h.tagName[1])),
      );
      expect(levels[0], "first heading is h1").toBe(1);
      const jumps = levels.flatMap((l, i) => (i > 0 && l > levels[i - 1] + 1 ? [`h${levels[i - 1]} → h${l}`] : []));
      expect(jumps).toEqual([]);
    });
  }

  test("every page has a unique title and description", async ({ page }) => {
    const seen: { path: string; title: string; description: string }[] = [];
    for (const path of PAGES) {
      await page.goto(path);
      seen.push({
        path,
        title: await page.title(),
        description: (await page.locator('meta[name="description"]').getAttribute("content")) ?? "",
      });
    }
    expect(new Set(seen.map((s) => s.title)).size, JSON.stringify(seen.map((s) => s.title))).toBe(PAGES.length);
    expect(new Set(seen.map((s) => s.description)).size).toBe(PAGES.length);
    for (const s of seen) expect(s.description.length, `${s.path} description length`).toBeGreaterThan(50);
  });

  test("html declares its language and every image has alt text", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      const missingAlt = await page.locator("img:not([alt])").count();
      expect(missingAlt, `${path} images without alt`).toBe(0);
    }
  });
});

/* ------------------------------------------------------------------ */
/* Keyboard & focus                                                     */
/* ------------------------------------------------------------------ */
test.describe("Audit · keyboard and focus", () => {
  test("focused controls show a visible focus ring", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "Safari does not Tab to links by default");
    await page.goto("/");
    const missing: string[] = [];
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        return {
          name: (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 40),
          visible: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2,
        };
      });
      if (info && !info.visible) missing.push(info.name);
    }
    expect(missing).toEqual([]);
  });

  test("contact form submits with the Enter key", async ({ page }) => {
    await page.goto("/#contact");
    const form = page.getByTestId("contact-form");
    await form.getByLabel("Name").focus();
    await page.keyboard.press("Enter");
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(form.getByLabel("Name")).toBeFocused();
  });
});

test.describe("Audit · mobile menu focus management", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1024, "menu button only exists below 1024px");

  test("Escape returns focus to the menu button", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByTestId("menu-toggle");
    await toggle.click();
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await menu.getByRole("link").first().focus();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test("page content behind the open menu is not reachable", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("menu-toggle").click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    // Content hidden behind the full-screen menu must be inert for keyboard and screen-reader users.
    await expect(page.locator("main")).toHaveAttribute("inert", "");
    await expect(page.locator("footer")).toHaveAttribute("inert", "");
  });
});

/* ------------------------------------------------------------------ */
/* Touch targets (WCAG 2.2 SC 2.5.8, minimum 24×24 CSS px)              */
/* ------------------------------------------------------------------ */
test.describe("Audit · touch targets", () => {
  test.skip(({ isMobile }) => !isMobile, "touch viewports only");

  for (const path of ["/", "/projects/motiv"]) {
    test(`${path} interactive targets are at least 24×24px`, async ({ page }) => {
      await page.goto(path);
      const small = await page.locator("a[href], button, select, input, textarea").evaluateAll((els) =>
        els
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return false; // not rendered
            const cs = getComputedStyle(el);
            if (cs.visibility === "hidden") return false;
            // Visually hidden until focused (the skip link) — becomes a full-size button on focus.
            if (el.classList.contains("sr-only")) return false;
            // WCAG inline-text exception: links inside running sentences.
            if (el.tagName === "A" && cs.display === "inline" && el.parentElement?.tagName === "P") return false;
            return r.width < 24 || r.height < 24;
          })
          .map((el) => {
            const r = el.getBoundingClientRect();
            return `${(el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 30)} (${Math.round(r.width)}×${Math.round(r.height)})`;
          }),
      );
      expect(small).toEqual([]);
    });
  }
});

/* ------------------------------------------------------------------ */
/* Theme toggle state, motion, external links                           */
/* ------------------------------------------------------------------ */
test.describe("Audit · interactions", () => {
  test("theme toggle exposes its state to assistive tech", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const toggle = page.getByTestId("theme-toggle");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  test.describe("with motion enabled", () => {
    test.use({ reducedMotion: "no-preference" });
    test("hero spec sheet animation completes", async ({ page }) => {
      await page.goto("/");
      const sheet = page.getByTestId("spec-sheet");
      await expect(sheet.getByText("✓ 7 passed")).toBeVisible();
      await expect
        .poll(() => sheet.locator(".spec-passed").evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 })
        .toBe("1");
      await expect
        .poll(() => sheet.locator(".spec-running").evaluate((el) => getComputedStyle(el).opacity), { timeout: 5000 })
        .toBe("0");
      const rowOpacity = await sheet.locator("dl > div").evaluateAll((rows) => rows.map((r) => getComputedStyle(r).opacity));
      expect(rowOpacity.every((o) => o === "1")).toBe(true);
    });
  });

  test("GitHub profile link resolves", async ({ request, browserName, isMobile }) => {
    test.skip(browserName !== "chromium" || isMobile, "one network check is enough");
    // LinkedIn blocks automated requests (HTTP 999), so it is verified manually; GitHub can be checked.
    let status = 0;
    try {
      status = (await request.get("https://github.com/saqib-jamil", { timeout: 15_000 })).status();
    } catch {
      test.skip(true, "no outbound network from the test runner");
    }
    expect(status).toBe(200);
  });
});

/* ------------------------------------------------------------------ */
/* 404 handling across every viewport                                    */
/* ------------------------------------------------------------------ */
test.describe("Audit · error states", () => {
  test.use({ allowedConsoleErrors: [NOT_FOUND_LOG] });
  test("404 page fits the viewport and offers a way back", async ({ page }) => {
    const res = await page.goto("/missing-page");
    expect(res?.status()).toBe(404);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
  });
});
