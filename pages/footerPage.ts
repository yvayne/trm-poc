import { Page } from "@playwright/test";

export class FooterPage {
  private page: Page;
  private allRightsReservedLabel: string;
  private aboutUsLink: string;
  private privacyLink: string;
  private termsLink: string;

  constructor(page: Page) {
    this.page = page;
    this.allRightsReservedLabel =
      "span[class='MuiTypography-root MuiTypography-caption css-1l64syo']";
    this.aboutUsLink = "a[href='https://www.topstep.com/about-us/']";
    this.privacyLink = "a[href='https://www.topstep.com/privacy-policy/']";
    this.termsLink = "a[href='https://www.topstep.com/terms-of-use/']";
  }

  async clickOnAboutUsLink() {
    await this.page.locator(this.aboutUsLink).click();
  }

  async clickOnPrivacyLink() {
    await this.page.locator(this.privacyLink).click();
  }

  async clickOnTermsLink() {
    await this.page.locator(this.termsLink).click();
  }

  async clickOnAllRightsReservedLabel() {
    await this.page.locator(this.allRightsReservedLabel).click();
  }
}
