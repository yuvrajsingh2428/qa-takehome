import { Page, Locator, expect } from "@playwright/test";

export abstract class BasePage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url: string = "/") {
    this.page = page;
    this.url = url;
  }

  /**
   * Navigate to the page's defined URL.
   */
  async navigate(): Promise<void> {
    await this.page.goto(this.url);
  }

  /**
   * Wait for DOM content to be loaded.
   */
  async waitForDomLoaded(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }

  /**
   * Wait for network to become idle.
   */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }
}
