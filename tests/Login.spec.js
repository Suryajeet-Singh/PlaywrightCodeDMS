import { allure } from "allure-playwright";
import { expect, test } from "../fixtures/BaseTest.js";
import users from "../testdata/users.json";
import logger from "../utils/Logger.js";

const addLoginMetadata = (story, severity) => {
  allure.epic("Authentication");
  allure.feature("Login");
  allure.story(story);
  allure.severity(severity);
  allure.tags("ui", "login");
};

const loginAsStandardUser = async (loginPage) => {
  logger.info("Submitting a standard-user login.");
  await loginPage.login(users.standardUser);
  await expect(loginPage.authenticatedIndicator).toBeVisible();
};

test.describe("Login", () => {
  test("Positive Login", async ({ loginPage }) => {
    addLoginMetadata("Positive Login", "critical");

    await loginAsStandardUser(loginPage);
  });

  test("Invalid Credentials", async ({ loginPage }) => {
    addLoginMetadata("Invalid Credentials", "normal");
    logger.info("Submitting an invalid-credential login.");

    await loginPage.login(users.invalidUser);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("Blank Username", async ({ loginPage }) => {
    addLoginMetadata("Blank Username", "normal");
    logger.info("Submitting a login with a blank username.");

    await loginPage.login(users.blankUsername);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("Blank Password", async ({ loginPage }) => {
    addLoginMetadata("Blank Password", "normal");
    logger.info("Submitting a login with a blank password.");

    await loginPage.login(users.blankPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("Session Validation", async ({ loginPage }) => {
    addLoginMetadata("Session Validation", "critical");

    await loginAsStandardUser(loginPage);
    logger.info("Reloading to validate the authenticated session.");
    await loginPage.refreshSession();

    await expect(loginPage.authenticatedIndicator).toBeVisible();
  });

  test("Logout Validation", async ({ loginPage }) => {
    addLoginMetadata("Logout Validation", "critical");

    await loginAsStandardUser(loginPage);
    logger.info("Logging out the authenticated user.");
    await loginPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.authenticatedIndicator).toBeHidden();
  });
});
