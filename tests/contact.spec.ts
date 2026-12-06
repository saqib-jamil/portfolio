import { test, expect } from "./fixtures";

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#contact");
  });

  test("shows all errors on empty submit and focuses the first field", async ({ page }) => {
    const form = page.getByTestId("contact-form");
    await form.getByRole("button", { name: "Send message" }).click();

    await expect(form.getByText("Please enter your name.")).toBeVisible();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(form.getByText(/at least 20 characters/)).toBeVisible();
    await expect(form.getByLabel("Name")).toBeFocused();
    await expect(form.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
  });

  test("rejects an invalid email", async ({ page }) => {
    const form = page.getByTestId("contact-form");
    await form.getByLabel("Name").fill("Jane Recruiter");
    await form.getByLabel("Email").fill("jane@company");
    await form.getByLabel("Message").fill("We would like to talk about a QA automation role.");
    await form.getByRole("button", { name: "Send message" }).click();

    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(form.getByLabel("Email")).toBeFocused();
  });

  test("clears a field's error once the user edits it", async ({ page }) => {
    const form = page.getByTestId("contact-form");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByText("Please enter your name.")).toBeVisible();
    await form.getByLabel("Name").fill("J");
    await expect(form.getByText("Please enter your name.")).toBeHidden();
  });

  test("valid input builds a pre-filled email", async ({ page, browserName }) => {
    const form = page.getByTestId("contact-form");
    await form.getByLabel("Name").fill("Jane Recruiter");
    await form.getByLabel("Email").fill("jane@company.com");
    await form.getByLabel("What is this about?").selectOption("Contract or freelance project");
    await form.getByLabel("Message").fill("We would like to talk about a QA automation role.");
    let mailto: string;
    if (browserName === "webkit") {
      // Headless WebKit has no email app, so it follows the mailto: link as a navigation.
      const nav = page.waitForEvent("framenavigated", (f) => f.url().startsWith("mailto:"));
      await form.getByRole("button", { name: "Send message" }).click();
      mailto = (await nav).url();
    } else {
      await form.getByRole("button", { name: "Send message" }).click();
      await expect(form.getByRole("alert")).toHaveCount(0);
      await expect(form.getByRole("status")).toContainText("Your email app should now be open");
      mailto = (await form.getAttribute("data-mailto")) ?? "";
    }
    expect(mailto).toMatch(/^mailto:saqibjameel276@gmail\.com\?/);
    const decoded = decodeURIComponent(mailto);
    expect(decoded).toContain("Contract or freelance project — from Jane Recruiter");
    expect(decoded).toContain("jane@company.com");
  });
});
