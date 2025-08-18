import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['junit', { outputFile: 'reports/junit-api.xml' }], ['allure-playwright']],
  use: {
    baseURL: process.env.BASE_API_URL || 'https://automationexercise.com/api',
  },
});
