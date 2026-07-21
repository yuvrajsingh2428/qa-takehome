import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ConfirmationPage extends BasePage {
  private readonly confirmSection: Locator;
  private readonly confirmBody: Locator;
  private readonly title: Locator;
  private readonly itemsCount: Locator;
  private readonly totalPaid: Locator;
  private readonly giftMessage: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.confirmSection = page.locator("#view-confirm");
    this.confirmBody = page.locator("#confirm-body");
    this.title = this.confirmBody.locator("h2");
    this.itemsCount = this.confirmBody.locator("p", { hasText: "Items:" });
    this.totalPaid = this.confirmBody.locator(".paid");
    this.giftMessage = this.confirmBody.locator(".gift");
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.confirmSection).toBeVisible();
    await expect(this.title).toContainText("Thank you");
  }

  async getOrderSummary(): Promise<string> {
    return await this.confirmBody.innerText();
  }

  async getTotalPaid(): Promise<number> {
    const text = await this.totalPaid.textContent();
    if (!text) return 0;
    const match = text.match(/\$?([\d,.]+)/);
    return match ? parseFloat(match[1].replace(/,/g, "")) : 0;
  }

  async getItemCount(): Promise<number> {
    const text = await this.itemsCount.textContent();
    if (!text) return 0;
    const match = text.match(/Items:\s*(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  async verifyCustomerName(name: string): Promise<void> {
    await expect(this.title).toHaveText(`Thank you, ${name}!`);
  }

  async verifyGiftMessage(message: string): Promise<void> {
    await expect(this.giftMessage).toHaveText(message);
  }

  async continueShopping(): Promise<void> {
    await this.page.locator("#nav-store").click();
  }
}
