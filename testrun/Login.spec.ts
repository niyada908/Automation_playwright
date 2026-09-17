import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import loginData from '../testdata/loginData';
import environments from '../config/environment';

test('TC01 - Verify user can login with valid username and valid password', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.login(loginData.validUser.username, loginData.validUser.password);

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('TC02 - Verify login fails with invalid username', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.enterUsername(loginData.invalidUsername.username);
  await loginPage.clickNext();
  await loginPage.verifyInvalidUsernameError();
});

test('TC03 - Verify login fails with invalid password', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.enterUsername(loginData.invalidPassword.username);
  await loginPage.clickNext();
  await loginPage.enterPassword(loginData.invalidPassword.password);
  await loginPage.clickLogin();
  await loginPage.verifyInvalidPasswordError();
});

test('TC04 - Verify login fails with blank username', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.clickNext();
  await loginPage.verifyBlankUsernameError();
});

test('TC05 - Verify login fails with blank password', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.enterUsername(loginData.blankPassword.username);
  await loginPage.clickNext();
  await loginPage.clickLogin();
  await loginPage.verifyBlankPasswordError();
});

test('TC06 - Verify login accepts username with leading and trailing spaces', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.login(loginData.usernameWithSpaces.username, loginData.usernameWithSpaces.password);

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('TC07 - Verify password is masked', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.enterUsername(loginData.validUser.username);
  await loginPage.clickNext();
  await loginPage.enterPassword(loginData.validUser.password);

  await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'password');
});

test('TC08 - Verify show and hide password functionality', async ({ page }) => {
  await page.goto(`${environments.staging.baseUrl}/login`);

  const loginPage = new LoginPage(page);

  await loginPage.enterUsername(loginData.validUser.username);
  await loginPage.clickNext();
  await loginPage.enterPassword(loginData.validUser.password);

  await loginPage.clickShowHidePassword();
  await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'text');

  await loginPage.clickShowHidePassword();
  await expect(loginPage.passwordTextbox).toHaveAttribute('type', 'password');
});
