import { defineConfig, devices } from "@playwright/test";

// Set PLAYWRIGHT_CHANNEL=chrome to use your installed Chrome instead of Playwright's Chromium.
const channel = process.env["PLAYWRIGHT_CHANNEL"];
const baseURL = process.env["BASE_URL"] ?? "http://localhost:3100";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 1 : 0,
  reporter: process.env["CI"] ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "on-first-retry", ...(channel && { channel }) },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
  ],
  // Tests run against the production build, so run `npm run build` first. Set BASE_URL to test a deployed site.
  ...(!process.env["BASE_URL"] && {
    webServer: { command: "npm run preview -- --port 3100", url: baseURL, reuseExistingServer: false },
  }),
});
