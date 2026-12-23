import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('login page is reachable and exposes email and password controls', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(page).toHaveURL(/app\.wingify\.com\/#\/login/);
  expect(await loginPage.isLoaded()).toBeTruthy();
  await expect(loginPage.email.first()).toBeVisible();
  await expect(loginPage.password.first()).toBeVisible();
});

test('invalid credentials remain unauthenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('invalid@example.invalid', 'NotARealPassword-123!');

  await expect(page).not.toHaveURL(/(?:dashboard|accounts|experiments)/i, { timeout: 15_000 });
  await expect(loginPage.password.first()).toBeVisible();
});

test('valid credentials authenticate when VWO_EMAIL and VWO_PASSWORD are provided', async ({ page }) => {
  const email = process.env.VWO_EMAIL;
  const password = process.env.VWO_PASSWORD;
  test.skip(!email || !password, 'Set VWO_EMAIL and VWO_PASSWORD to run valid-login coverage.');

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(email!, password!);

  await expect(page).not.toHaveURL(/#\/login/i, { timeout: 30_000 });
  await expect(page.locator('body')).not.toContainText(/sign in|log in/i);
});
