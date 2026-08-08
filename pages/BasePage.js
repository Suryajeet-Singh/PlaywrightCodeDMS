// pages/BasePage.js

export default class BasePage {
    /**
     * Base constructor for all page objects.
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigate to a relative URL.
     * Example:
     * await navigate('/login');
     *
     * @param {string} path
     */
    async navigate(path = '/DMLogin') {
        await this.page.goto(path);
    }

    /**
     * Get current page URL.
     *
     * @returns {Promise<string>}
     */
    async getCurrentUrl() {
        return this.page.url();
    }

    /**
     * Get current page title.
     *
     * @returns {Promise<string>}
     */
    async getPageTitle() {
        return this.page.title();
    }

    /**
     * Reload current page.
     */
    async refresh() {
        await this.page.reload();
    }

    /**
     * Navigate backward.
     */
    async goBack() {
        await this.page.goBack();
    }

    /**
     * Navigate forward.
     */
    async goForward() {
        await this.page.goForward();
    }

    /**
     * Close current page/tab.
     */
    async closePage() {
        await this.page.close();
    }

    /**
     * Return Playwright Page instance.
     *
     * Useful for advanced scenarios.
     */
    getPage() {
        return this.page;
    }
}