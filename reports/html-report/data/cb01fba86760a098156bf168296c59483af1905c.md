# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DMClientWorkflow.spec.js >> DM Client Workflow >> Fill out and send an insurance form application
- Location: tests/DMClientWorkflow.spec.js:14:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://preprod.rscube.com:16004/DMLogin", waiting until "domcontentloaded"

```

# Test source

```ts
  167 |     },
  168 | 
  169 | 
  170 |     /**
  171 |      * Screenshot Utility Fixture
  172 |      */
  173 |     screenshots: async ({ page }, use) => {
  174 |         await use(new ScreenshotUtils(page));
  175 |     },
  176 | 
  177 | });
  178 | 
  179 | 
  180 | export { expect };
  181 | 
  182 | 
  183 | /**
  184 |  * ==========================================================
  185 |  * BEFORE ALL
  186 |  * ==========================================================
  187 |  *
  188 |  * Runs once for the worker.
  189 |  */
  190 | test.beforeAll(async ({ browser }) => {
  191 | 
  192 |     logger.info("Playwright worker started.", {
  193 | 
  194 |         browser: browser.browserType().name(),
  195 | 
  196 |         browserVersion: browser.version(),
  197 | 
  198 |         environment: config.environment,
  199 | 
  200 |     });
  201 | 
  202 | });
  203 | 
  204 | 
  205 | /**
  206 |  * ==========================================================
  207 |  * BEFORE EACH
  208 |  * ==========================================================
  209 |  *
  210 |  * Runs before every test.
  211 |  */
  212 | test.beforeEach(async ({ page, context }, testInfo) => {
  213 | 
  214 |     if (!config.baseUrl) {
  215 |         throw new Error(
  216 |             `BASE_URL is not configured for the ${config.environment} environment. ` +
  217 |             `Expected environments/.env.${config.environment}.`,
  218 |         );
  219 |     }
  220 | 
  221 |     /**
  222 |      * Allure metadata
  223 |      */
  224 |     allure.owner(
  225 |         process.env.TEST_OWNER || "QA Automation"
  226 |     );
  227 | 
  228 |     allure.parameter(
  229 |         "environment",
  230 |         config.environment
  231 |     );
  232 | 
  233 |     allure.parameter(
  234 |         "browser",
  235 |         testInfo.project.name
  236 |     );
  237 | 
  238 |     allure.parameter(
  239 |         "retry",
  240 |         String(testInfo.retry)
  241 |     );
  242 | 
  243 | 
  244 |     /**
  245 |      * Logging
  246 |      */
  247 |     logger.info("Test started.", {
  248 | 
  249 |         project: testInfo.project.name,
  250 | 
  251 |         retry: testInfo.retry,
  252 | 
  253 |         title: testInfo.title,
  254 | 
  255 |         environment: config.environment,
  256 | 
  257 |     });
  258 | 
  259 | 
  260 |     /**
  261 |      * Navigate to application.
  262 |      *
  263 |      * baseURL is already configured in playwright.config.js.
  264 |      *
  265 |      * Therefore only the application path is required here.
  266 |      */
> 267 |     await page.goto(applicationPath,{ waitUntil: "domcontentloaded"});
      |                ^ Error: page.goto: Target page, context or browser has been closed
  268 | 
  269 | 
  270 |     logger.info("Application navigation completed.", {
  271 | 
  272 |         pageCount: context.pages().length,
  273 | 
  274 |         title: testInfo.title,
  275 | 
  276 |         url: page.url(),
  277 | 
  278 |     });
  279 | 
  280 | });
  281 | 
  282 | 
  283 | /**
  284 |  * ==========================================================
  285 |  * AFTER EACH
  286 |  * ==========================================================
  287 |  *
  288 |  * Runs after every test.
  289 |  */
  290 | test.afterEach(async ({ page }, testInfo) => {
  291 | 
  292 |     const failed =
  293 |         testInfo.status !== testInfo.expectedStatus;
  294 | 
  295 | 
  296 |     try {
  297 | 
  298 |         /**
  299 |          * Attach execution details to Allure.
  300 |          */
  301 |         await testInfo.attach(
  302 |             "Test execution details",
  303 |             {
  304 |                 body: Buffer.from(
  305 |                     JSON.stringify(
  306 |                         {
  307 |                             title: testInfo.title,
  308 | 
  309 |                             status: testInfo.status,
  310 | 
  311 |                             expectedStatus:
  312 |                                 testInfo.expectedStatus,
  313 | 
  314 |                             project:
  315 |                                 testInfo.project.name,
  316 | 
  317 |                             retry:
  318 |                                 testInfo.retry,
  319 | 
  320 |                             url:
  321 |                                 page.isClosed()
  322 |                                     ? undefined
  323 |                                     : page.url(),
  324 | 
  325 |                             errors:
  326 |                                 testInfo.errors.map(
  327 |                                     ({ message, stack }) => ({
  328 |                                         message,
  329 |                                         stack,
  330 |                                     })
  331 |                                 ),
  332 |                         },
  333 |                         null,
  334 |                         2
  335 |                     )
  336 |                 ),
  337 | 
  338 |                 contentType:
  339 |                     "application/json",
  340 |             }
  341 |         );
  342 | 
  343 |     } catch (error) {
  344 | 
  345 |         /**
  346 |          * Diagnostics should never hide
  347 |          * the actual test failure.
  348 |          */
  349 |         logger.warn(
  350 |             "Unable to attach execution details.",
  351 |             {
  352 |                 error: error.message,
  353 | 
  354 |                 title: testInfo.title,
  355 |             }
  356 |         );
  357 | 
  358 |     } finally {
  359 | 
  360 |         logger.log(
  361 |             failed ? "error" : "info",
  362 | 
  363 |             "Test finished.",
  364 | 
  365 |             {
  366 |                 expectedStatus:
  367 |                     testInfo.expectedStatus,
```