import { Page } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private usernameInput: string;
  private passwordInput: string;
  private loginButton: string;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = "#email-input";
    this.passwordInput = "#password-input";
    this.loginButton = "//button[contains(text(),'Login')]";
  }

  async navigate(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState("domcontentloaded");
  }

  async setUsername(username: string) {
    await this.page.fill(this.usernameInput, username);
  }

  async setPassword(password: string) {
    await this.page.fill(this.passwordInput, password);
  }
  async clickLogin() {
    await this.page.click(this.loginButton);
  }

  async login(username: string, password: string) {
    await this.setUsername(username);
    await this.setPassword(password);
    await this.clickLogin();
  }

  async loginToPageWithCredentials(
    url: string,
    username: string,
    password: string
  ) {
    await this.navigate(url);
    await this.login(username, password);
  }
}
