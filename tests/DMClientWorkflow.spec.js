import { allure } from "allure-playwright";
import path from "path";
import { expect, test } from "../fixtures/BaseTest.js";
import workflow from "../testdata/dmClientWorkflow.json";
import users from "../testdata/users.json";
import logger from "../utils/Logger.js";

const attachmentPath = path.resolve(
  process.cwd(),
  workflow.invitation.attachmentPath,
);

test.describe("DM Client Workflow", () => {
  test("Fill out and send an insurance form application", async ({
    homePage,
    loginPage,
  }) => {
    allure.epic("DM Client");
    allure.feature("Insurance Form Application");
    allure.story("Send an agency invitation");
    allure.severity("critical");
    allure.tags("dm-client", "onboarding", "insurance");

    await test.step("Log in to the application", async () => {
      logger.info("Logging in for the DM client workflow.");
      await loginPage.login(users.standardUser);
      await expect(homePage.sendInvitationButton).toBeVisible( {timeout: 20000 });
    });

    const generatedAgencyName =
      await test.step("Complete the invitation form", async () => {
        await homePage.openSendInvitation();
        await homePage.selectRegistrationType(
          workflow.invitation.registrationType,
        );
        const agencyName = await homePage.enterAgencyName(
          workflow.invitation.agencyName,
        );
        await homePage.enterEmail(workflow.invitation.email);
        await homePage.selectLineOfBusiness(workflow.invitation.lineOfBusiness);
        await homePage.selectCommissionType(workflow.invitation.commissionType);
        await homePage.selectRolloverPotential(
          workflow.invitation.rolloverPotential,
        );
        await homePage.selectAgencyNetworkMembership(
          workflow.invitation.memberOfAgencyNetwork,
        );
        await homePage.enterAgencyType(workflow.invitation.agencyType);
        await homePage.addComments(workflow.invitation.comments);
        await homePage.addAttachment(attachmentPath);
        return agencyName;
      });

    allure.parameter("generated agency name", generatedAgencyName);
    allure.parameter("registration type", workflow.invitation.registrationType);
    allure.parameter("line of business", workflow.invitation.lineOfBusiness);

    await test.step("Advance through clearance and email preview", async () => {
      await homePage.continueFromInvitation();
      await expect(homePage.clearanceNextButton).toBeVisible();
      await homePage.continueFromClearance();
      await expect(homePage.applicationLink).toBeVisible();
    });

    const applicationUrl = await homePage.getApplicationLink();
    expect(
      applicationUrl,
      "the email preview should include an application link",
    ).toBeTruthy();

    await test.step("Send the invitation and open the application", async () => {
      await homePage.sendEmail();
      await expect(homePage.emailSentSuccess).toBeVisible();
      logger.info("DM invitation email sent successfully.", {
        agencyName: generatedAgencyName,
      });
      await homePage.openApplicationForm(applicationUrl);
    });

    await expect.poll(() => homePage.getCurrentUrl()).toBe(applicationUrl);
  });
});
