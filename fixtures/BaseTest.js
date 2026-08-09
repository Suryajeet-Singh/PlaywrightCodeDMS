// import { test as base, expect } from "@playwright/test";
// import BasePage from "../pages/BasePage.js";
// import HomePage from "../pages/HomePage.js";
// import LoginPage from "../pages/LoginPage.js";
// import ScreenshotUtils from "../utils/ScreenshotUtils.js";
// import { allure } from "allure-playwright";
// import logger from "../utils/Logger.js";

// const applicationPath = process.env.APP_PATH || "/DMLogin";

// /**
//  * Project test fixture.
//  *
//  * The page, context and browser fixtures below are Playwright's own fixtures.
//  * This file only creates page-object helpers around the supplied page; it never
//  * launches a browser or creates a context/page itself.
//  */
// export const test = base.extend({
//   basePage: async ({ page }, use) => {
//     await use(new BasePage(page));
//   },

//   loginPage: async ({ page }, use) => {
//     await use(new LoginPage(page));
//   },

//   homePage: async ({ page }, use) => {
//     await use(new HomePage(page));
//   },

//   screenshots: async ({ page }, use) => {
//     await use(new ScreenshotUtils(page));
//   },
// });

// export { expect };

// test.beforeAll(async ({ browser }) => {
//   logger.info("Playwright worker started.", {
//     browser: browser.browserType().name(),
//     browserVersion: browser.version(),
//   });
// });

// test.beforeEach(async ({ page, context }, testInfo) => {
//   allure.owner(process.env.TEST_OWNER || "QA Automation");
//   allure.parameter("environment", process.env.ENV || "dev");
//   allure.parameter("browser", testInfo.project.name);
//   allure.parameter("retry", String(testInfo.retry));

//   logger.info("Test started.", {
//     project: testInfo.project.name,
//     retry: testInfo.retry,
//     title: testInfo.title,
//   });

//   // `page` and `context` are the native, test-scoped Playwright fixtures.
//   // Navigating this page keeps each test isolated without allocating another one.
//   await page.goto(applicationPath, { waitUntil: "domcontentloaded" });
//   logger.info("Application navigation completed.", {
//     pageCount: context.pages().length,
//     title: testInfo.title,
//     url: page.url(),
//   });
// });

// test.afterEach(async ({ page }, testInfo) => {
//   const failed = testInfo.status !== testInfo.expectedStatus;

//   try {
//     await testInfo.attach("Test execution details", {
//       body: Buffer.from(
//         JSON.stringify(
//           {
//             title: testInfo.title,
//             status: testInfo.status,
//             expectedStatus: testInfo.expectedStatus,
//             project: testInfo.project.name,
//             retry: testInfo.retry,
//             url: page.isClosed() ? undefined : page.url(),
//             errors: testInfo.errors.map(({ message, stack }) => ({
//               message,
//               stack,
//             })),
//           },
//           null,
//           2,
//         ),
//       ),
//       contentType: "application/json",
//     });
//   } catch (error) {
//     // Diagnostics must never replace the assertion or navigation failure.
//     logger.warn("Unable to attach execution details.", {
//       error: error.message,
//       title: testInfo.title,
//     });
//   } finally {
//     // Do not close page/context/browser here. Playwright finalizes its native
//     // screenshot, video and trace attachments after this hook. The Allure
//     // reporter imports them directly from the Playwright test result.
//     logger.log(failed ? "error" : "info", "Test finished.", {
//       expectedStatus: testInfo.expectedStatus,
//       project: testInfo.project.name,
//       status: testInfo.status,
//       title: testInfo.title,
//     });
//   }
// });

// test.afterAll(async ({ browser }) => {
//   logger.info("Playwright worker finished.", {
//     browser: browser.browserType().name(),
//   });
// });


import { test as base, expect } from "@playwright/test";

import BasePage from "../pages/BasePage.js";
import HomePage from "../pages/HomePage.js";
import LoginPage from "../pages/LoginPage.js";

import ScreenshotUtils from "../utils/ScreenshotUtils.js";
import { allure } from "allure-playwright";
import logger from "../utils/Logger.js";

import config from "../config/config.js";


const applicationPath = process.env.APP_PATH || "/DMLogin";
/**
 * Project Test Fixtures
 *
 * Playwright provides:
 * - browser
 * - context
 * - page
 *
 * This file only creates reusable Page Object fixtures.
 *
 * Browser, Context and Page are NOT manually created here.
 */
export const test = base.extend({

    /**
     * Base Page Fixture
     */
    basePage: async ({ page }, use) => {
        await use(new BasePage(page));
    },


    /**
     * Login Page Fixture
     */
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },


    /**
     * Home Page Fixture
     */
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },


    /**
     * Screenshot Utility Fixture
     */
    screenshots: async ({ page }, use) => {
        await use(new ScreenshotUtils(page));
    },

});


export { expect };


/**
 * ==========================================================
 * BEFORE ALL
 * ==========================================================
 *
 * Runs once for the worker.
 */
test.beforeAll(async ({ browser }) => {

    logger.info("Playwright worker started.", {

        browser: browser.browserType().name(),

        browserVersion: browser.version(),

        environment: config.environment,

    });

});


/**
 * ==========================================================
 * BEFORE EACH
 * ==========================================================
 *
 * Runs before every test.
 */
test.beforeEach(async ({ page, context }, testInfo) => {

    if (!config.baseUrl) {
        throw new Error(
            `BASE_URL is not configured for the ${config.environment} environment. ` +
            `Expected environments/.env.${config.environment}.`,
        );
    }

    /**
     * Allure metadata
     */
    allure.owner(
        process.env.TEST_OWNER || "QA Automation"
    );

    allure.parameter(
        "environment",
        config.environment
    );

    allure.parameter(
        "browser",
        testInfo.project.name
    );

    allure.parameter(
        "retry",
        String(testInfo.retry)
    );


    /**
     * Logging
     */
    logger.info("Test started.", {

        project: testInfo.project.name,

        retry: testInfo.retry,

        title: testInfo.title,

        environment: config.environment,

    });


    /**
     * Navigate to application.
     *
     * baseURL is already configured in playwright.config.js.
     *
     * Therefore only the application path is required here.
     */
    await page.goto(applicationPath,{ waitUntil: "domcontentloaded"});


    logger.info("Application navigation completed.", {

        pageCount: context.pages().length,

        title: testInfo.title,

        url: page.url(),

    });

});


/**
 * ==========================================================
 * AFTER EACH
 * ==========================================================
 *
 * Runs after every test.
 */
test.afterEach(async ({ page }, testInfo) => {

    const failed =
        testInfo.status !== testInfo.expectedStatus;


    try {

        /**
         * Attach execution details to Allure.
         */
        await testInfo.attach(
            "Test execution details",
            {
                body: Buffer.from(
                    JSON.stringify(
                        {
                            title: testInfo.title,

                            status: testInfo.status,

                            expectedStatus:
                                testInfo.expectedStatus,

                            project:
                                testInfo.project.name,

                            retry:
                                testInfo.retry,

                            url:
                                page.isClosed()
                                    ? undefined
                                    : page.url(),

                            errors:
                                testInfo.errors.map(
                                    ({ message, stack }) => ({
                                        message,
                                        stack,
                                    })
                                ),
                        },
                        null,
                        2
                    )
                ),

                contentType:
                    "application/json",
            }
        );

    } catch (error) {

        /**
         * Diagnostics should never hide
         * the actual test failure.
         */
        logger.warn(
            "Unable to attach execution details.",
            {
                error: error.message,

                title: testInfo.title,
            }
        );

    } finally {

        logger.log(
            failed ? "error" : "info",

            "Test finished.",

            {
                expectedStatus:
                    testInfo.expectedStatus,

                project:
                    testInfo.project.name,

                status:
                    testInfo.status,

                title:
                    testInfo.title,
            }
        );

    }

});


/**
 * ==========================================================
 * AFTER ALL
 * ==========================================================
 *
 * Runs once after the worker finishes.
 */
test.afterAll(async ({ browser }) => {

    logger.info(
        "Playwright worker finished.",
        {
            browser:
                browser.browserType().name(),

            environment:
                config.environment,
        }
    );

});
