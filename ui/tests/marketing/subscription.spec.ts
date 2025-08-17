import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { uniqueEmail } from '../../data/factories';

test.describe('Marketing - Subscription', () => {
  test('@smoke subscribe on home page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.subscribe(uniqueEmail('sub'));
  });
});
