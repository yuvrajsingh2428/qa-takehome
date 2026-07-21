import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  private readonly checkoutSection: Locator;
  private readonly nameInput: Locator;
  private readonly emailInput: Locator;
  private readonly giftInput: Locator;
  private readonly placeOrderBtn: Locator;
  private readonly errorMsg: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.checkoutSection = page.locator("#view-checkout");
    this.nameInput = page.locator("#name");
    this.emailInput = page.locator("#email");
    this.giftInput = page.locator("#gift");
    this.placeOrderBtn = page.locator("#place-order");
    this.errorMsg = page.locator("#checkout-msg");
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.checkoutSection).toBeVisible();
    await expect(
      this.page.locator("h1", { hasText: "Checkout" }),
    ).toBeVisible();
  }

  async verifyCheckoutVisible(): Promise<void> {
    await expect(this.checkoutSection).toBeVisible();
  }

  async fillName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillGiftMessage(message: string): Promise<void> {
    await this.giftInput.fill(message);
  }

  async fillCheckoutForm(
    name: string,
    email: string,
    giftMessage?: string,
  ): Promise<void> {
    await this.fillName(name);
    await this.fillEmail(email);
    if (giftMessage) {
      await this.fillGiftMessage(giftMessage);
    }
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderBtn.click();
  }

  async verifyValidationError(expectedMessage: string): Promise<void> {
    await expect(this.errorMsg).toHaveText(expectedMessage);
  }
}
