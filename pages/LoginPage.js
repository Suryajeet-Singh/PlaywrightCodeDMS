// pages/LoginPage.js

import BasePage from './BasePage.js';

export default class LoginPage extends BasePage {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);

        // -------------------------
        // Locators
        // -------------------------

        this.usernameInput = page.locator('(//input[@type="text"])[2]');

        this.passwordInput = page.locator('//input[@type="password"]');

        this.loginButton = page.locator('//a[@id="submitForm"]');

    }

    /**
     * Login using valid credentials.
     *
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {

        await this.usernameInput.fill(username);

        await this.passwordInput.fill(password);

        await this.loginButton.click();
    }

    /**
     * Logout from application.
     */
    async logout() {

        await this.logoutButton.click();
    }

    /**
     * Login using invalid credentials.
     *
     * @param {string} username
     * @param {string} password
     */
    async invalidLogin(username, password) {

        await this.login(username, password);
    }

    /**
     * Login using blank credentials.
     */
    async blankLogin() {

        await this.login('', '');
    }

    /**
     * Returns true if login is successful.
     *
     * @returns {Promise<boolean>}
     */
    async verifyLogin() {

        return await this.loginSuccessMessage.isVisible();
    }

    /**
     * Returns true if logout is successful.
     *
     * @returns {Promise<boolean>}
     */
    async verifyLogout() {

        return await this.loginButton.isVisible();
    }

    /**
     * Returns login error message.
     *
     * @returns {Promise<string>}
     */
    async getLoginErrorMessage() {

        return await this.loginErrorMessage.textContent();
    }

}