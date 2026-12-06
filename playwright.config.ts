import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // One retry absorbs WebKit-on-Windows load stalls; retried passes are reported as "flaky".
  retries: 1,
  reporter: [["list"], ["html", { open: "never" }], ["json", { outputFile: "reports/results.json" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    // Disables scroll-reveal animations so assertions don't race them.
    reducedMotion: "reduce",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] } },
    { name: "mobile-safari", use: { ...devices["iPhone 14"] } },
    { name: "tablet-chrome", use: { ...devices["Galaxy Tab S4"] } },
    { name: "tablet-safari", use: { ...devices["iPad (gen 7)"] } },
    { name: "tablet-landscape", use: { ...devices["iPad (gen 7) landscape"] } },
  ],
  // Tests run against the production build. Set BASE_URL to test a deployed site instead.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npm run start -- -p ${PORT}`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
