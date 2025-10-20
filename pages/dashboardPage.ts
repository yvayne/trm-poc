import { Page } from "@playwright/test";

import { TraderBasePage } from "../pages/traderBasePage";

export class DashboardPage extends TraderBasePage {
  constructor(page: Page) {
    super(page);
  }
}
