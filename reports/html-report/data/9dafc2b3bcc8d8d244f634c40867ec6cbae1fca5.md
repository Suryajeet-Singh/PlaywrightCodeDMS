# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DMClientWorkflow.spec.js >> DM Client Workflow >> Fill out and send an insurance form application
- Location: tests/DMClientWorkflow.spec.js:14:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "https://preprod.rscube.com:16004/DMPublic/?aar_requestid=yKZZkyafu6M%3D"
Received: "https://preprod.rscube.com:16004/DMPublic/adminBrokerageDetailsStep1.do"

Call Log:
- Timeout 10000ms exceeded while waiting on the predicate
```

# Test source

```ts
  1  | import { allure } from "allure-playwright";
  2  | import path from "path";
  3  | import { expect, test } from "../fixtures/BaseTest.js";
  4  | import workflow from "../testdata/dmClientWorkflow.json";
  5  | import users from "../testdata/users.json";
  6  | import logger from "../utils/Logger.js";
  7  | 
  8  | const attachmentPath = path.resolve(
  9  |   process.cwd(),
  10 |   workflow.invitation.attachmentPath,
  11 | );
  12 | 
  13 | test.describe("DM Client Workflow", () => {
  14 |   test("Fill out and send an insurance form application", async ({
  15 |     homePage,
  16 |     loginPage,
  17 |   }) => {
  18 |     allure.epic("DM Client");
  19 |     allure.feature("Insurance Form Application");
  20 |     allure.story("Send an agency invitation");
  21 |     allure.severity("critical");
  22 |     allure.tags("dm-client", "onboarding", "insurance");
  23 | 
  24 |     await test.step("Log in to the application", async () => {
  25 |       logger.info("Logging in for the DM client workflow.");
  26 |       await loginPage.login(users.standardUser);
  27 |       await expect(homePage.sendInvitationButton).toBeVisible( {timeout: 20000 });
  28 |     });
  29 | 
  30 |     const generatedAgencyName =
  31 |       await test.step("Complete the invitation form", async () => {
  32 |         await homePage.openSendInvitation();
  33 |         await homePage.selectRegistrationType(
  34 |           workflow.invitation.registrationType,
  35 |         );
  36 |         const agencyName = await homePage.enterAgencyName(
  37 |           workflow.invitation.agencyName,
  38 |         );
  39 |         await homePage.enterEmail(workflow.invitation.email);
  40 |         await homePage.selectLineOfBusiness(workflow.invitation.lineOfBusiness);
  41 |         await homePage.selectCommissionType(workflow.invitation.commissionType);
  42 |         await homePage.selectRolloverPotential(
  43 |           workflow.invitation.rolloverPotential,
  44 |         );
  45 |         await homePage.selectAgencyNetworkMembership(
  46 |           workflow.invitation.memberOfAgencyNetwork,
  47 |         );
  48 |         await homePage.enterAgencyType(workflow.invitation.agencyType);
  49 |         await homePage.addComments(workflow.invitation.comments);
  50 |         await homePage.addAttachment(attachmentPath);
  51 |         return agencyName;
  52 |       });
  53 | 
  54 |     allure.parameter("generated agency name", generatedAgencyName);
  55 |     allure.parameter("registration type", workflow.invitation.registrationType);
  56 |     allure.parameter("line of business", workflow.invitation.lineOfBusiness);
  57 | 
  58 |     await test.step("Advance through clearance and email preview", async () => {
  59 |       await homePage.continueFromInvitation();
  60 |       await expect(homePage.clearanceNextButton).toBeVisible();
  61 |       await homePage.continueFromClearance();
  62 |       await expect(homePage.applicationLink).toBeVisible();
  63 |     });
  64 | 
  65 |     const applicationUrl = await homePage.getApplicationLink();
  66 |     expect(
  67 |       applicationUrl,
  68 |       "the email preview should include an application link",
  69 |     ).toBeTruthy();
  70 | 
  71 |     await test.step("Send the invitation and open the application", async () => {
  72 |       await homePage.sendEmail();
  73 |       await expect(homePage.emailSentSuccess).toBeVisible();
  74 |       logger.info("DM invitation email sent successfully.", {
  75 |         agencyName: generatedAgencyName,
  76 |       });
  77 |       await homePage.openApplicationForm(applicationUrl);
  78 |     });
  79 | 
> 80 |     await expect.poll(() => homePage.getCurrentUrl()).toBe(applicationUrl);
     |                                                       ^ Error: expect(received).toBe(expected) // Object.is equality
  81 |   });
  82 | });
  83 | 
```