import { test, expect } from '@playwright/test';

const BASE_URL = 'https://stage2.centrim.com.au/login';

const VALID_USER = process.env.CENTRIM_USER ?? 'superadmin';
const VALID_PASSWORD = process.env.CENTRIM_PASSWORD ?? 'Meera@123#';

test.describe('Centrim Life - Login Scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('TC01 - Valid credentials log in successfully', async ({ page }) => {
    await page.locator('#identity').fill(VALID_USER);
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toBeVisible();
  });

  test('TC02 - Non-existent username is rejected', async ({ page }) => {
    await page.locator('#identity').fill('nosuchuser123');
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC03 - Valid username, wrong password is rejected', async ({ page }) => {
    await page.locator('#identity').fill(VALID_USER);
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill('WrongPass@999');
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC04 - Empty username blocks progression', async ({ page }) => {
    await page.getByRole('link', { name: 'Next' }).click();
    await expect(page.locator('#identity')).toBeVisible();
  });

  test('TC05 - Empty password blocks login', async ({ page }) => {
    await page.locator('#identity').fill(VALID_USER);
    await page.getByRole('link', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC06 - Both fields empty', async ({ page }) => {
    await page.getByRole('link', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC07 - Username case variation', async ({ page }) => {
    await page.locator('#identity').fill(VALID_USER.toUpperCase());
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log In' }).click();
  });

  test('TC08 - Password is case-sensitive', async ({ page }) => {
    await page.locator('#identity').fill(VALID_USER);
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill(VALID_PASSWORD.toLowerCase());
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC09 - Leading/trailing spaces in username', async ({ page }) => {
    await page.locator('#identity').fill(`  ${VALID_USER}  `);
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Log In' }).click();
  });

  test('TC10 - SQL-injection style string is safely rejected', async ({ page }) => {
    await page.locator('#identity').fill("' OR '1'='1");
    await page.getByRole('link', { name: 'Next' }).click();
    await page.locator('#password').fill("' OR '1'='1");
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC11 - Invalid email format', async ({ page }) => {
    await page.locator('#identity').fill('not-an-email@@@');
    await page.getByRole('link', { name: 'Next' }).click();
    await expect(page.getByRole('link', { name: 'avatar' })).toHaveCount(0);
  });

  test('TC12 - Forgot password link opens reset flow', async ({ page }) => {
    await page.getByRole('link', { name: 'Forgot your Password' }).click();
    await expect(page.locator('#email')).toBeVisible();
  });
});
