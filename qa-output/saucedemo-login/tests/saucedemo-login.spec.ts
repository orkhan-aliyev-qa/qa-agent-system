import { test, expect, Page } from '@playwright/test';

// Public demo site: the login page itself shows these test users and the shared password.
const BASE_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';

const sel = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  error: '[data-test="error"]',
};

async function login(page: Page, username: string, password: string) {
  if (username) await page.locator(sel.username).fill(username);
  if (password) await page.locator(sel.password).fill(password);
  await page.locator(sel.loginButton).click();
}

async function expectStaysOnLogin(page: Page) {
  await expect(page).toHaveURL(BASE_URL);
  await expect(page.locator(sel.loginButton)).toBeVisible();
}

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('TC-LOGIN-001 Verify standard_user logs in with valid password', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator(sel.error)).toHaveCount(0);
  });

  test('TC-LOGIN-003 Verify locked_out_user cannot log in', async ({ page }) => {
    await login(page, 'locked_out_user', PASSWORD);
    await expect(page.locator(sel.error)).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expectStaysOnLogin(page);
  });

  test('TC-LOGIN-004 Verify error when both fields are empty', async ({ page }) => {
    await login(page, '', '');
    await expect(page.locator(sel.error)).toHaveText('Epic sadface: Username is required');
    await expectStaysOnLogin(page);
  });

  test('TC-LOGIN-006 Verify error when password is empty', async ({ page }) => {
    await login(page, 'standard_user', '');
    await expect(page.locator(sel.error)).toHaveText('Epic sadface: Password is required');
    await expectStaysOnLogin(page);
  });

  test('TC-LOGIN-007 Verify login fails with wrong password for valid user', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_pass_123');
    await expect(page.locator(sel.error)).toHaveText(
      'Epic sadface: Username and password do not match any user in this service'
    );
    await expectStaysOnLogin(page);
  });
});
