import { expect, test } from "@playwright/test";

import { LoginPage } from "../pages/loginPage";
import { DashboardPage } from "../pages/dashboardPage";

test.describe("UI Smoke Tests", { tag: "@smokeUI" }, () => {
  const url = "https://trm-staging1.topstep.com/login";
  const username = "yvayne+apiuser02@topstep.com";
  const password = "Test@123";

  test.beforeAll(async () => {});

  test("Login into TRM as a trader is succesfull", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.loginToPageWithCredentials(url, username, password);
    //Check if the login was successful by verifying the presence of topStep logo.
    await expect(dashboardPage.getSidebarPage().getTopStepLogo()).toBeVisible();
    expect(dashboardPage.getSidebarPage().topStepLogoIsVisible()).toBeTruthy();
    await dashboardPage.getSidebarPage().clickOnLogoutButton();
  });
});
