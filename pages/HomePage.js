import BasePage from "./BasePage.js";

export default class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    this.sendInvitationButton = page.locator(
      "#send_invite_page_level_paradigm_label",
    );
    this.agencyNameInput = page.locator(
      "#ajax_field_entity_name_forInvitation",
    );
    this.emailInput = page.locator("#ajax_field_toemail_forInvitation");
    this.registrationTypes = {
      "primary agency": page.locator(
        "#ajax_field_selected_agency_registration_type_id_0",
      ),
      "secondary agency": page.locator(
        "#ajax_field_selected_agency_registration_type_id_1",
      ),
      "producer registration": page.locator(
        "#ajax_field_selected_agency_registration_type_id_2",
      ),
    };
    this.lineOfBusinesses = {
      "commercial insurance": page.locator(
        "#ajax_field_selected_agency_lob_id_0",
      ),
      "farm insurance": page.locator("#ajax_field_selected_agency_lob_id_1"),
      "middle market": page.locator("#ajax_field_selected_agency_lob_id_2"),
      "personal insurance": page.locator(
        "#ajax_field_selected_agency_lob_id_3",
      ),
    };
    this.commissionTypes = {
      "regular commissions": page.locator(
        "#ajax_field_selected_commission_type_id_0",
      ),
      "special commissions": page.locator(
        "#ajax_field_selected_commission_type_id_1",
      ),
    };
    this.rolloverPotentials = {
      yes: page.locator("#ajax_field_any_rollover_potential_0"),
      no: page.locator("#ajax_field_any_rollover_potential_1"),
    };
    this.agencyNetworkMemberships = {
      yes: page.locator("#ajax_field_isMasterAssociatedAgency_0"),
      no: page.locator("#ajax_field_isMasterAssociatedAgency_1"),
    };
    this.agencyTypeInput = page
      .locator("#ajax_field_Entity_Type_General_Detail");
    this.commentsInput = page.locator("#ajax_field_comments");
    this.attachmentInput = page.locator("#ajax_field_file");
    this.addAttachmentButton = page.locator(".icon-plus");
    this.invitationNextButton = page.locator(
      "#SendOnboardingInvitationStep1_Nextlabel",
    );
    this.clearanceNextButton = page.locator(
      "#sendOnboardingInvitationNameClearanceStep_next_label",
    );
    this.applicationLink = page.locator(
      "#emailBodyContent a[href][target='_blank']",
    );
    this.sendEmailButton = page.locator("#selectEmailTemplate_sendemail_label");
    this.emailSentSuccess = page.locator(
      "#pageMsg:text-is('Invitation has been sent successfully')",
    );
  }

  async openSendInvitation() {
    await this.sendInvitationButton.click();
  }

  async selectRegistrationType(value) {
    await this.selectOption(this.registrationTypes, value, "registration type");
  }

  async enterAgencyName(value) {
    const agencyName =
      value.toLowerCase() === "random"
        ? `Agency-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        : value;

    await this.agencyNameInput.fill(agencyName);
    return agencyName;
  }

  async enterEmail(value) {
    await this.emailInput.fill(value);
  }

  async selectLineOfBusiness(value) {
    await this.selectOption(this.lineOfBusinesses, value, "line of business");
  }

  async selectCommissionType(value) {
    await this.selectOption(this.commissionTypes, value, "commission type");
  }

  async selectRolloverPotential(value) {
    await this.selectOption(
      this.rolloverPotentials,
      value,
      "rollover potential",
    );
  }

  async selectAgencyNetworkMembership(value) {
    await this.selectOption(
      this.agencyNetworkMemberships,
      value,
      "agency network membership",
    );
  }

  async enterAgencyType(value) {
      await this.agencyTypeInput.selectOption(value);
  }

  async addComments(value) {
    await this.commentsInput.fill(value);
  }

  async addAttachment(filePath) {
    await this.attachmentInput.setInputFiles(filePath);
    await this.addAttachmentButton.click();
  }

  async continueFromInvitation() {
    await this.invitationNextButton.click();
  }

  async continueFromClearance() {
    await this.clearanceNextButton.click();
  }

  async getApplicationLink() {
    return this.applicationLink.getAttribute("href");
  }

  async sendEmail() {
    await this.sendEmailButton.click();
  }

  async openApplicationForm(applicationUrl) {
    await this.page.goto(applicationUrl, { waitUntil: "domcontentloaded" });
  }

  async selectOption(options, value, fieldName) {
    const option = options[value.toLowerCase()];

    if (!option) {
      throw new Error(`Unsupported ${fieldName}: ${value}`);
    }

    await option.check({ force: true });
  }
}
