// playwright.config.js

import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables.
// Example:
// ENV=qa npm test
dotenv.config({
  path: `.env.${process.env.ENV || 'dev'}`
});

export default defineConfig({

  // --------------------------------------------------
  // Test Directory
  // --------------------------------------------------
  testDir: './tests',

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
  retries: process.env.CI ? 2 : 1,

  // --------------------------------------------------
  // Number of parallel workers
  // --------------------------------------------------
  workers: process.env.CI ? 4 : undefined,

  // --------------------------------------------------
  // Global Timeout
  // --------------------------------------------------
  timeout: 60 * 1000,

  // --------------------------------------------------
  // Expect Timeout
  // --------------------------------------------------
  expect: {
    timeout: 10000
  },

  // --------------------------------------------------
  // Reports
  // --------------------------------------------------
  reporter: [

    ['list'],

    ['html', {
      outputFolder: 'reports/html-report',
      open: 'never'
    }],

    ['allure-playwright'],

    ['json', {
      outputFile: 'reports/results.json'
    }]
  ],

  // --------------------------------------------------
  // Shared Browser Configuration
  // --------------------------------------------------
  use: {

    baseURL: process.env.BASE_URL,

    headless: process.env.HEADLESS === 'true',

    actionTimeout: 10000,

    navigationTimeout: 30000,

    ignoreHTTPSErrors: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    viewport: {
      width: 1920,
      height: 1080
    },

    launchOptions: {
      slowMo: Number(process.env.SLOW_MO || 0)
    }
  },

  // --------------------------------------------------
  // Cross Browser Projects
  // --------------------------------------------------
  projects: [

    {
      name: 'Chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    },

    {
      name: 'Firefox',
      use: {
        ...devices['Desktop Firefox']
      }
    },

    {
      name: 'WebKit',
      use: {
        ...devices['Desktop Safari']
      }
    }

  ]

});