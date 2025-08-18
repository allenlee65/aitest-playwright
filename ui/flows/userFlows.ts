import { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

export async function registerNewUser(page: Page) {
  const home = new HomePage(page);
  const auth = new AuthPage(page);
  await home.goto();
  await home.openSignupLogin();
  await auth.register();
}

export async function loginUser(page: Page, email: string, password: string) {
  const home = new HomePage(page);
  const auth = new AuthPage(page);
  await home.goto();
  await home.openSignupLogin();
  await auth.login(email, password);
}
