import dotenv from 'dotenv';

const environment = process.env.ENV || 'qa';

dotenv.config({
    path: `environments/.env.${environment}`,
    quiet: true,
});

const config = {
    environment,

    env: environment,

    baseUrl: process.env.BASE_URL,

    browser: process.env.BROWSER || 'chromium',

    headless: process.env.HEADLESS === 'true',

    timeout: Number(process.env.TIMEOUT || 60000),

    expectTimeout: Number(process.env.EXPECT_TIMEOUT || 10000),

    actionTimeout: Number(process.env.ACTION_TIMEOUT || 10000),

    navigationTimeout: Number(
        process.env.NAVIGATION_TIMEOUT || 30000
    ),

    retries: Number(process.env.RETRY_COUNT || 0),

    workers: Number(process.env.WORKERS || 1),

    slowMo: Number(process.env.SLOW_MO || 0),

    trace: process.env.TRACE || 'off',

    video: process.env.VIDEO || 'off',

    screenshot: process.env.SCREENSHOT || 'only-on-failure'
};

export default config;
