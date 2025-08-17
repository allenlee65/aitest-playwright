import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }
  async openProducts() {
    await this.page.getByRole('link', { name: /products/i }).click();
  }
  async openCart() {
    await this.page.getByRole('link', { name: /cart/i }).click();
  }
  async openSignupLogin() {
    await this.page.getByRole('link', { name: /signup \/ login/i }).click();
  }

  async subscribe(email: string) {
    // Scroll to the subscription section (footer area)
    const subscriptionSection = this.page.getByText(/subscription/i);
    await subscriptionSection.scrollIntoViewIfNeeded();

    // Fill the "Your email address" input
    const emailInput = this.page.getByPlaceholder(/your email address/i);
    await emailInput.waitFor({ state: 'visible' });
    await emailInput.fill(email);

    // Click the Subscribe button next to the field
    // The button may be an icon button; try the arrow button first, then fallback to first submit
    const subscribeButton = this.page.getByRole('button', { name: /arrow/i });
    if (await subscribeButton.count()) {
      await subscribeButton.first().click();
    } else {
      await this.page.locator('form').locator('button[type="submit"]').first().click();
    }

    // Verify success message
    await expect(this.page.getByText(/you have been successfully subscribed/i)).toBeVisible({
      timeout: 10000,
    });
  }
}
