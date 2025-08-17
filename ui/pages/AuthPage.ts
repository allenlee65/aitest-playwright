import { Page, expect } from '@playwright/test';
import { userFactory } from '../data/factories';

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address1: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

export class AuthPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.getByRole('heading', { name: /login to your account/i }).waitFor();
    await this.page
      .getByPlaceholder(/email address/i)
      .first()
      .fill(email);
    await this.page
      .getByPlaceholder(/password/i)
      .first()
      .fill(password);
    await this.page.getByRole('button', { name: /login/i }).click();
    // await expect(this.page.getByText(/Logged in as/i)).toBeVisible();
  }

  async register(): Promise<void> {
    await this.page.getByRole('heading', { name: /new user signup!/i }).waitFor();
    await this.page
      .getByPlaceholder(/name/i)
      .fill(userFactory().firstName + ' ' + userFactory().lastName);
    await this.page.locator('form[action*="signup"] input[name="email"]').fill(userFactory().email);
    await this.page.getByRole('button', { name: /signup/i }).click();

    // Enter Account Information
    await this.page.getByText(/enter account information/i).waitFor();
    await this.page
      .getByRole('radio', { name: /Mr./i })
      .click()
      .catch(() => {});
    await this.page.getByLabel(/password/i).fill('P@ssw0rd123!');
    await this.page.keyboard.press('PageDown');
    await this.page
      .locator('#days')
      .selectOption('1')
      .catch(() => {});
    await this.page
      .locator('#months')
      .selectOption('1')
      .catch(() => {});
    await this.page
      .locator('#years')
      .selectOption('1990')
      .catch(() => {});
    // Address Information
    await this.page.keyboard.press('PageDown');
    await this.page.getByLabel(/first name/i).fill(userFactory().firstName);
    await this.page.getByLabel(/last name/i).fill(userFactory().lastName);
    await this.page
      .getByLabel(/^address/i)
      .first()
      .fill(userFactory().address1);
    await this.page
      .getByLabel(/country/i)
      .selectOption({ label: userFactory().country })
      .catch(() => {});
    await this.page.getByLabel(/state/i).fill(userFactory().state);
    await this.page.getByLabel(/city/i).fill(userFactory().city);
    await this.page.getByLabel(/zipcode/i).fill(userFactory().zipcode);
    await this.page.getByLabel(/mobile number/i).fill(userFactory().mobile);

    await this.page.getByRole('button', { name: /create account/i }).click();
    // Verify creation and proceed
    // await this.page.getByText(/Account Created!/i).waitFor({ timeout: 15000 });
    // await this.page.getByRole('button', { name: /Continue/i }).click();

    // Final verification (logged in state)
    // await expect(this.page.getByText(/Logged in as/i)).toBeVisible({ timeout: 10000 });
  }

  async logout() {
    await this.page.getByRole('link', { name: /logout/i }).click();
    await expect(this.page.getByRole('heading', { name: /Login to your account/i })).toBeVisible();
  }
}
