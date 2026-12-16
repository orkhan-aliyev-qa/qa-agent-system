import { test, expect } from '@playwright/test';

// DEMO: failures on purpose, to exercise the qa-reporter triage.
const BASE_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce'; // public demo password shown on the login page

test.describe('Reporter demo', () => {
  test.beforeEach(async ({ page }) => { await page.goto(BASE_URL); });

  test('TC-DEMO-001 Verify standard_user reaches Products page', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('TC-DEMO-002 Verify problem_user sees a distinct image for every product', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('problem_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('.inventory_item img').first()).toBeVisible();
    const srcs = await page.locator('.inventory_item img').evaluateAll(
      (imgs) => imgs.map((i) => (i as HTMLImageElement).getAttribute('src')));
    expect(srcs.length).toBeGreaterThan(0);
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  test('TC-DEMO-003 Verify login button logs standard_user in (deliberately broken selector)', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-btn"]').click({ timeout: 5000 }); // wrong on purpose
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });
});
