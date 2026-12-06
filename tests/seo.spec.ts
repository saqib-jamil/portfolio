import { test, expect } from "./fixtures";

test.describe("SEO", () => {
  test("homepage has description, Open Graph tags and structured data", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /SQA Automation Engineer/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Saqib Jamil/);
    await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="icon"]').first()).toBeAttached();

    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe("Saqib Jamil");
    expect(ld.sameAs).toContain("https://github.com/saqib-jamil");
  });

  test("has exactly one h1", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
  });

  test("sitemap lists the homepage and every case study", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();
    for (const slug of ["spark-crm", "motiv", "rellax", "lss", "ndisync"]) {
      expect(xml).toContain(`/projects/${slug}</loc>`);
    }
  });

  test("robots.txt allows crawling and links the sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    const txt = await res.text();
    expect(txt).toMatch(/Allow: \//);
    expect(txt).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });

  test("Open Graph image is a 1200×630 PNG", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
    const buf = await res.body();
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  });
});
