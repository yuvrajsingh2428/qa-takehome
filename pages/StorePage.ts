import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class StorePage extends BasePage {
  private readonly storeSection: Locator;
  private readonly productList: Locator;
  private readonly productCards: Locator;
  private readonly cartNavBtn: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.storeSection = page.locator("#view-store");
    this.productList = page.locator("#product-list");
    this.productCards = page.locator(".product");
    this.cartNavBtn = page.locator("#nav-cart");
  }

  async open(): Promise<void> {
    await this.navigate();
    await this.verifyLoaded();
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.storeSection).toBeVisible();
    await expect(this.page.locator("h1", { hasText: "Shop" })).toBeVisible();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  getProductByName(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }

  async addProductToCart(name: string): Promise<void> {
    const product = this.getProductByName(name);
    await product.locator(".add-btn").click();
  }

  async verifyOutOfStock(name: string): Promise<void> {
    const product = this.getProductByName(name);
    await expect(product.locator(".stock")).toHaveText(/stock:\s*0/i);
  }

  async openCart(): Promise<void> {
    await this.cartNavBtn.click();
  }
}
