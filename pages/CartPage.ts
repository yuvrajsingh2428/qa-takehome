import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private readonly cartSection: Locator;
  private readonly cartRows: Locator;
  private readonly discountInput: Locator;
  private readonly applyDiscountBtn: Locator;
  private readonly discountMsg: Locator;
  private readonly summaryBox: Locator;
  private readonly checkoutBtn: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.cartSection = page.locator("#view-cart");
    this.cartRows = page.locator(".cart-row");
    this.discountInput = page.locator("#discount-input");
    this.applyDiscountBtn = page.locator("#apply-discount");
    this.discountMsg = page.locator("#discount-msg");
    this.summaryBox = page.locator("#summary");
    this.checkoutBtn = page.locator("#go-checkout");
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.cartSection).toBeVisible();
    await expect(
      this.page.locator("h1", { hasText: "Your Cart" }),
    ).toBeVisible();
  }

  getCartItems(): Locator {
    return this.cartRows;
  }

  private getCartItemByName(name: string): Locator {
    return this.cartRows.filter({ hasText: name });
  }

  async increaseQuantity(name: string): Promise<void> {
    await this.getCartItemByName(name)
      .locator('.qty-btn[data-delta="1"]')
      .click();
  }

  async decreaseQuantity(name: string): Promise<void> {
    await this.getCartItemByName(name)
      .locator('.qty-btn[data-delta="-1"]')
      .click();
  }

  async removeItem(name: string): Promise<void> {
    await this.getCartItemByName(name).locator(".remove-btn").click();
  }

  async verifyItemPresent(name: string): Promise<void> {
    await expect(this.getCartItemByName(name)).toBeVisible();
  }

  async verifyItemRemoved(name: string): Promise<void> {
    await expect(this.getCartItemByName(name)).toHaveCount(0);
  }

  async applyDiscount(code: string): Promise<void> {
    await this.discountInput.fill(code);
    await this.applyDiscountBtn.click();
  }

  async verifyDiscountApplied(): Promise<void> {
    await expect(this.discountMsg).toHaveText("Discount applied.");
  }

  async verifyDiscountMessage(msg: string): Promise<void> {
    await expect(this.discountMsg).toHaveText(msg);
  }

  private async getSummaryValue(label: string | RegExp): Promise<number> {
    const text = await this.summaryBox.locator('div', { hasText: label }).textContent();
    if (!text) return 0;
    // Extract numbers after colon and optional $ sign, ignoring inline numbers like (8%)
    const match = text.match(/:\s*(-?\$?[\d,.]+)/);
    if (match) {
        return parseFloat(match[1].replace('$', '').replace(/,/g, ''));
    }
    return 0;
  }

  async getSubtotal(): Promise<number> {
    return this.getSummaryValue("Subtotal:");
  }

  async getTax(): Promise<number> {
    return this.getSummaryValue("Tax");
  }

  async getShipping(): Promise<number> {
    return this.getSummaryValue("Shipping:");
  }

  async getGrandTotal(): Promise<number> {
    return this.getSummaryValue(/^Total:/);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutBtn.click();
  }
}
