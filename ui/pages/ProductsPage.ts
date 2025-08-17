import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/products');
  }

  async verifyAllProductsVisible() {
    await expect(this.page.getByRole('heading', { name: /all products/i })).toBeVisible();
    await expect(this.page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  }

  async search(term: string) {
    await this.page.getByPlaceholder(/search product/i).fill(term);

    // Can not locate the search button, try another way to do "Search"
    await this.page.keyboard.press('Tab');
    await this.page.keyboard.press('Enter');

    // Click the Search button
    //await this.page.getByRole('button', { name: /submit/i }).click();
    await expect(this.page.getByText(/SEARCHED PRODUCTS/i)).toBeVisible();
  }

  async openFirstProductDetails() {
    await this.page.locator('.features_items .product-image-wrapper').first().hover();
    await this.page
      .getByRole('link', { name: /view product/i })
      .first()
      .click();
  }
}
