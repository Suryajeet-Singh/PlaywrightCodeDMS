// pages/LoginPage.js

import BasePage from "./BasePage.js";

export default class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    this.usernameInput = page.locator('(//input[@type="text"])[2]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator("#submitForm");
    this.errorMessage = page
      .locator('[role="alert"], .alert-danger, .error, .invalid-feedback')
      .first();
    this.logoutButton = page.locator("#header_logout_security");
    this.authenticatedIndicator = page.locator(
      "#send_invite_page_level_paradigm_label",
    );
  }

  /**
   * Submit the login form using a data-driven user record.
   *
   * @param {{userName: string, password: string}} user
   */
  async login(user) {
    await this.usernameInput.fill(user.userName);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  /**
   * End the current authenticated session.
   */
  async logout() {
    await this.logoutButton.click();
  }

  /**
   * Reload the application to verify that the current session is retained.
   */
  async refreshSession() {
    await this.refresh();
  }

  /**
   * @returns {Promise<boolean>}
   */
  async isLoginErrorVisible() {
    return this.errorMessage.isVisible();
  }

  /**
   * @returns {Promise<boolean>}
   */
  async isAuthenticated() {
    return this.authenticatedIndicator.isVisible();
  }

  /**
   * @returns {Promise<string>}
   */
  async getLoginErrorMessage() {
    return (await this.errorMessage.textContent())?.trim() || "";
  }
}
