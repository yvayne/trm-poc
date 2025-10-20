import { Page } from "@playwright/test";

import { FooterPage } from "./footerPage";
import { HeaderPage } from "./headerPage";
import { SideBarPage } from "./sidebarPage";

export class TraderBasePage {
  private page: Page;
  private sidebarPage: SideBarPage;
  private headerPage: HeaderPage;
  private footerPage: FooterPage;

  constructor(page: Page) {
    this.page = page;
    this.sidebarPage = new SideBarPage(page);
    this.headerPage = new HeaderPage(page);
    this.footerPage = new FooterPage(page);
  }

  public getSidebarPage(): SideBarPage {
    return this.sidebarPage;
  }

  public getHeaderPage(): HeaderPage {
    return this.headerPage;
  }

  public getFooterPage(): FooterPage {
    return this.footerPage;
  }
}
