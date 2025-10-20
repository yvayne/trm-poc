import { Locator, Page } from "@playwright/test";

export class SideBarPage {
  private page: Page;
  private topStepLogo: Locator;
  private logoutButton: string;

  constructor(page: Page) {
    this.page = page;
    this.topStepLogo = this.page.locator(
      "a[class='MuiButtonBase-root css-w0qfok']"
    );
    this.logoutButton = "button[aria-label='Logout']";
  }

  public async clickOnOption(option: string) {
    const locator = `//h6/strong[text()='${option}']`;
    await this.page.waitForSelector(locator, { state: "visible" });
    await this.page.locator(locator).click();
  }

  public async clickOnLogoutButton(timeout = 5000) {
    await this.page
      .locator(this.logoutButton)
      .waitFor({ state: "visible", timeout });
    await this.page.locator(this.logoutButton).click();
  }

  public async topStepLogoIsVisible(timeout = 5000) {
    await this.topStepLogo.waitFor({ state: "visible", timeout });
    return this.topStepLogo.isVisible();
  }

  public getTopStepLogo(): Locator {
    return this.topStepLogo;
  }

  public async logoutButtonIsVisible() {
    await this.page.locator(this.logoutButton).waitFor({ state: "visible" });
    return this.page.locator(this.logoutButton).isVisible();
  }
}
