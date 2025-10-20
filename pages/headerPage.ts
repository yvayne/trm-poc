import { Page } from "@playwright/test";

export class HeaderPage {
  private page: Page;
  private hideSideBarButton: string;
  private lightModeButton: string;
  private darkModeButton: string;
  private startTradingCombineButton: string;

  constructor(page: Page) {
    this.page = page;
    this.hideSideBarButton = "button[data-cy='open-drawer']";
    this.lightModeButton = "svg[data-testid='LightModeOutlinedIcon']";
    this.darkModeButton = "svg[data-testid='DarkModeOutlinedIcon']";
    this.startTradingCombineButton =
      "//button[contains(text(),'START A TRADING COMBINE')]";
  }

  async clickOnHideSideBarButton() {
    await this.page
      .locator(this.hideSideBarButton)
      .waitFor({ state: "visible" });
    await this.page.locator(this.hideSideBarButton).click();
  }

  async clickOnDarkModeButton() {
    await this.page.locator(this.darkModeButton).waitFor({ state: "visible" });
    await this.page.locator(this.darkModeButton).click();
  }

  async clickOnstartTradingCombineButton() {
    await this.page
      .locator(this.startTradingCombineButton)
      .waitFor({ state: "visible" });
    await this.page.locator(this.startTradingCombineButton).click();
  }

  async clickOnLightModeButton() {
    await this.page.locator(this.lightModeButton).waitFor({ state: "visible" });
    await this.page.locator(this.lightModeButton).click();
  }
}
