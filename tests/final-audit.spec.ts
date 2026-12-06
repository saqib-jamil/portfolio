import { test, expect } from "./fixtures";

/** Final pre-deployment audit: SEO limits, freelance clarity, contact options, icons. */

const PAGES = ["/", "/projects/spark-crm", "/projects/motiv", "/projects/rellax", "/projects/lss", "/projects/ndisync"];

test.describe("Final audit · search snippets", () => {
  test.skip(({ browserName, isMobile }) => browserName !== "chromium" || isMobile, "metadata is engine-independent");

  test("titles fit in 60 characters and descriptions in 160", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const title = await page.title();
      const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
      expect(title.length, `${path} title: ${title}`).toBeLessThanOrEqual(60);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160);
    }
  });

  test("sitemap entries carry a last-modified date", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = (xml.match(/<url>/g) ?? []).length;
    expect(urls).toBe(PAGES.length);
    expect((xml.match(/<lastmod>/g) ?? []).length).toBe(urls);
  });

  test("Apple touch icon is a 180×180 PNG", async ({ page, request }) => {
    await page.goto("/");
    const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    expect(href).toBeTruthy();
    const res = await request.get(href!);
    expect(res.headers()["content-type"]).toContain("image/png");
    const buf = await res.body();
    expect([buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([180, 180]);
  });
});

test.describe("Final audit · freelance clarity", () => {
  test("services explain the process and what the client receives", async ({ page }) => {
    await page.goto("/#services");
    await expect(page.getByTestId("freelance-process").getByRole("listitem")).toHaveCount(4);
    await expect(page.getByTestId("freelance-deliverables").getByRole("listitem")).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Discuss a project" })).toHaveAttribute("href", "/#contact");
  });
});

test.describe("Final audit · contact matches stated availability", () => {
  test("form offers full-time, part-time and freelance topics", async ({ page }) => {
    await page.goto("/#contact");
    const options = await page.getByLabel("What is this about?").locator("option").allInnerTexts();
    expect(options).toEqual(["Full-time role", "Part-time role", "Contract or freelance project", "Something else"]);
  });
});
