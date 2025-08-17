import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.getByRole('link', { name: /cart/i }).click();
  }

  async verifyItems() {
    await expect(this.page.locator('#cart_info')).toBeVisible();
    // await expect(this.page.getByRole('heading', { name: /cart items/i })).toBeVisible();
    // await expect(this.page.locator('.cart_product_info')).toBeVisible();
  }

  async checkout() {
    await this.page.getByRole('link', { name: /proceed to checkout/i }).click();
  }

  async verifyEmpty() {
    await expect(this.page.getByText(/Cart is empty/i)).toBeVisible();
  }
}
