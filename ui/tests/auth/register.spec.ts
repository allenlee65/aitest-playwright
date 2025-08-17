import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { AuthPage } from '../../pages/AuthPage';
import { registeredUser, userFactory } from '../../data/factories';

test.describe('Auth - Register/Login/Logout', () => {
  test('@smoke register new user', async ({ page }) => {
    const home = new HomePage(page);
    const auth = new AuthPage(page);
    await home.goto();
    await home.openSignupLogin();
    await auth.register(userFactory());
  });

  test('@smoke login and logout', async ({ page }) => {
    const home = new HomePage(page);
    const auth = new AuthPage(page);
    const user = userFactory();
    await home.goto();
    // await home.openSignupLogin();
    // await auth.register(user);
    // await auth.logout();
    await home.openSignupLogin();
    await auth.login(
      registeredUser(user.email, user.password).email,
      registeredUser(user.email, user.password).password,
    );
    await auth.logout();
  });
});
