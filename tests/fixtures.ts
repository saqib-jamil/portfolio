import { test as base, expect } from "@playwright/test";

/**
 * Extends `page` so every test fails if the browser logs a console error
 * or the page throws an uncaught exception.
 * Tests that deliberately load a missing page can allow known messages with
 * `test.use({ allowedConsoleErrors: [/pattern/] })`.
 */
export const test = base.extend<{ allowedConsoleErrors: RegExp[]; consoleErrors: string[] }>({
  allowedConsoleErrors: [[], { option: true }],
  consoleErrors: [
    async ({ page, allowedConsoleErrors, browserName }, use) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("pageerror", (err) => errors.push(err.message));
      await use(errors);
      const allowed = browserName === "webkit" ? [...allowedConsoleErrors, ...WEBKIT_ABORT_LOGS] : allowedConsoleErrors;
      const unexpected = errors.filter((e) => !allowed.some((re) => re.test(e)));
      expect(unexpected, "browser console errors").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** The browser itself logs this when a page responds with 404. */
export const NOT_FOUND_LOG = /Failed to load resource: the server responded with a status of 404/;

/**
 * WebKit logs these when it cancels an in-flight request (e.g. a link prefetch
 * interrupted by a reload). They are browser noise, not application errors.
 */
const WEBKIT_ABORT_LOGS = [/due to access control checks/, /Failed sending data to the peer/];
