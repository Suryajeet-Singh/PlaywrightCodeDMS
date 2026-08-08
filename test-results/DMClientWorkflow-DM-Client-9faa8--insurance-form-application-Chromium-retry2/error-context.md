# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DMClientWorkflow.spec.js >> DM Client Workflow >> Fill out and send an insurance form application
- Location: tests/DMClientWorkflow.spec.js:14:7

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://preprod.rscube.com:16004/DMPublic/?aar_requestid=9TVAWlauoMg%3D", waiting until "domcontentloaded"

```

# Test source

```ts
  50  |     this.agencyNetworkMemberships = {
  51  |       yes: page.locator("#ajax_field_isMasterAssociatedAgency_0"),
  52  |       no: page.locator("#ajax_field_isMasterAssociatedAgency_1"),
  53  |     };
  54  |     this.agencyTypeInput = page
  55  |       .locator("#ajax_field_Entity_Type_General_Detail");
  56  |     this.commentsInput = page.locator("#ajax_field_comments");
  57  |     this.attachmentInput = page.locator("#ajax_field_file");
  58  |     this.addAttachmentButton = page.locator(".icon-plus");
  59  |     this.invitationNextButton = page.locator(
  60  |       "#SendOnboardingInvitationStep1_Nextlabel",
  61  |     );
  62  |     this.clearanceNextButton = page.locator(
  63  |       "#sendOnboardingInvitationNameClearanceStep_next_label",
  64  |     );
  65  |     this.applicationLink = page.locator(
  66  |       "#emailBodyContent a[href][target='_blank']",
  67  |     );
  68  |     this.sendEmailButton = page.locator("#selectEmailTemplate_sendemail_label");
  69  |     this.emailSentSuccess = page.locator(
  70  |       "#pageMsg:text-is('Invitation has been sent successfully')",
  71  |     );
  72  |   }
  73  | 
  74  |   async openSendInvitation() {
  75  |     await this.sendInvitationButton.click();
  76  |   }
  77  | 
  78  |   async selectRegistrationType(value) {
  79  |     await this.selectOption(this.registrationTypes, value, "registration type");
  80  |   }
  81  | 
  82  |   async enterAgencyName(value) {
  83  |     const agencyName =
  84  |       value.toLowerCase() === "random"
  85  |         ? `Agency-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  86  |         : value;
  87  | 
  88  |     await this.agencyNameInput.fill(agencyName);
  89  |     return agencyName;
  90  |   }
  91  | 
  92  |   async enterEmail(value) {
  93  |     await this.emailInput.fill(value);
  94  |   }
  95  | 
  96  |   async selectLineOfBusiness(value) {
  97  |     await this.selectOption(this.lineOfBusinesses, value, "line of business");
  98  |   }
  99  | 
  100 |   async selectCommissionType(value) {
  101 |     await this.selectOption(this.commissionTypes, value, "commission type");
  102 |   }
  103 | 
  104 |   async selectRolloverPotential(value) {
  105 |     await this.selectOption(
  106 |       this.rolloverPotentials,
  107 |       value,
  108 |       "rollover potential",
  109 |     );
  110 |   }
  111 | 
  112 |   async selectAgencyNetworkMembership(value) {
  113 |     await this.selectOption(
  114 |       this.agencyNetworkMemberships,
  115 |       value,
  116 |       "agency network membership",
  117 |     );
  118 |   }
  119 | 
  120 |   async enterAgencyType(value) {
  121 |       await this.agencyTypeInput.selectOption(value);
  122 |   }
  123 | 
  124 |   async addComments(value) {
  125 |     await this.commentsInput.fill(value);
  126 |   }
  127 | 
  128 |   async addAttachment(filePath) {
  129 |     await this.attachmentInput.setInputFiles(filePath);
  130 |     await this.addAttachmentButton.click();
  131 |   }
  132 | 
  133 |   async continueFromInvitation() {
  134 |     await this.invitationNextButton.click();
  135 |   }
  136 | 
  137 |   async continueFromClearance() {
  138 |     await this.clearanceNextButton.click();
  139 |   }
  140 | 
  141 |   async getApplicationLink() {
  142 |     return this.applicationLink.getAttribute("href");
  143 |   }
  144 | 
  145 |   async sendEmail() {
  146 |     await this.sendEmailButton.click();
  147 |   }
  148 | 
  149 |   async openApplicationForm(applicationUrl) {
> 150 |     await this.page.goto(applicationUrl, { waitUntil: "domcontentloaded" });
      |                     ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  151 |   }
  152 | 
  153 |   async selectOption(options, value, fieldName) {
  154 |     const option = options[value.toLowerCase()];
  155 | 
  156 |     if (!option) {
  157 |       throw new Error(`Unsupported ${fieldName}: ${value}`);
  158 |     }
  159 | 
  160 |     await option.check({ force: true });
  161 |   }
  162 | }
  163 | 
```