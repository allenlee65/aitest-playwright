import { Page, expect } from '@playwright/test';

export class ProductDetailPage {
  constructor(private page: Page) {}

  async verifyDetails() {
    //await expect(this.page.getByRole('heading', { name: /product details/i })).toBeVisible();
    await expect(this.page.getByText(/category:/i)).toBeVisible();
    await expect(this.page.getByText(/availability:/i)).toBeVisible();
    await expect(this.page.getByText(/condition:/i)).toBeVisible();
    await expect(this.page.getByText(/brand:/i)).toBeVisible();
  }

  async addToCart(quantity: number = 1) {
    if (quantity > 1) {
      await this.page
        .locator('#quantity')
        .fill(String(quantity))
        .catch(() => {});
    }
    await this.page.getByRole('button', { name: /add to cart/i }).click();
    await this.page
      .getByRole('button', { name: /continue shopping/i })
      .click()
      .catch(() => {});
  }
}
