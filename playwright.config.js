import { defineConfig, devices } from "@playwright/test";
import config from "./config/config.js";

export default defineConfig({

  // --------------------------------------------------
  // Test Directory
  // --------------------------------------------------

  testDir: "./tests",

  // --------------------------------------------------
  // Run tests in parallel
  // --------------------------------------------------

  fullyParallel: true,

  // --------------------------------------------------
  // Prevent accidental committed test.only
  // --------------------------------------------------

  forbidOnly: !!process.env.CI,

  // --------------------------------------------------
  // Retry failed tests
  // --------------------------------------------------

  retries: process.env.CI
    ? config.retries
    : config.retries,

  // --------------------------------------------------
  // Number of parallel workers
  // --------------------------------------------------

  workers: config.workers,

  // --------------------------------------------------
  // Global Timeout
  // --------------------------------------------------

  timeout: config.timeout,

  // --------------------------------------------------
  // Expect Timeout
  // --------------------------------------------------

  expect: {
    timeout: config.expectTimeout,
  },

  // --------------------------------------------------
  // Reports
  // --------------------------------------------------

  reporter: [

    // Console reporter
    ["list"],

    // HTML Report
    [
      "html",
      {
        outputFolder: "reports/html-report",
        open: "never",
      },
    ],

    // Allure Report
    [
      "allure-playwright",
      {
        resultsDir: "allure-results",

        detail: true,

        environmentInfo: {
          "Test Environment": config.environment,
          "Browser": config.browser,
          "Base URL": config.baseUrl || "not configured",
          "Headless": String(config.headless),
          "Node.js": process.version,
          "Operating System": `${process.platform} ${process.arch}`,
          "CI": String(Boolean(process.env.CI)),
        },
      },
    ],

    // JSON Report
    [
      "json",
      {
        outputFile: "reports/results.json",
      },
    ],
  ],

  // --------------------------------------------------
  // Shared Browser Configuration
  // --------------------------------------------------

  use: {

    // Base URL
    baseURL: config.baseUrl,

    // Headless / Headed
    headless: config.headless,

    // Action timeout
    actionTimeout: config.actionTimeout,

    // Navigation timeout
    navigationTimeout: config.navigationTimeout,

    // Ignore SSL certificate errors
    ignoreHTTPSErrors: true,

    // Screenshot
    screenshot: config.screenshot,

    // Video
    video: config.video,

    // Trace
    trace: config.trace,

    // Browser viewport
    viewport: {
      width: 1920,
      height: 1080,
    },

    // Browser launch options
    launchOptions: {
      slowMo: config.slowMo,
    },
  },

  // --------------------------------------------------
  // Cross Browser Projects
  // --------------------------------------------------

  projects: [
    {
      name: "Chromium",

      use: {
        ...devices["Desktop Chrome"],
      },
    },

    {
      name: "Firefox",

      use: {
        ...devices["Desktop Firefox"],
      },
    },

    {
      name: "WebKit",

      use: {
        ...devices["Desktop Safari"],
      },
    },
  ],
});
