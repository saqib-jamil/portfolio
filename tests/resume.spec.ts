import { test, expect } from "./fixtures";
import fs from "node:fs";

test.describe("Resume", () => {
  test("is served as a PDF", async ({ request }) => {
    const res = await request.get("/resume/Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
    const body = await res.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    // Hosts such as Vercel add Content-Disposition with the file's own name, which browsers
    // prefer over the link's `download` attribute — so the file itself must carry the proper name.
    const disposition = res.headers()["content-disposition"];
    if (disposition) expect(disposition).toContain('filename="Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf"');
  });

  test("downloads from the hero button with a clear file name", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit opens PDFs inline instead of emitting a download event");
    await page.goto("/");
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByTestId("hero-resume").click()]);
    expect(download.suggestedFilename()).toBe("Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf");
    const path = await download.path();
    expect(fs.statSync(path).size).toBeGreaterThan(10_000);
  });

  test("every resume link points to the same file", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page.locator('a[href*="/resume/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(3);
    expect(new Set(hrefs)).toEqual(new Set(["/resume/Saqib-Jamil-SQA-Automation-Engineer-Resume.pdf"]));
  });
});
