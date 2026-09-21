import { test as setup, expect } from '@playwright/test';

import LoginPage from '../pages/LoginPage';
import { targetEnvironment } from '../config/environment';
import credentials from '../testdata/credential';

const authFile = 'playwright/.auth/manager.json';

setup('authenticate manager', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const loginCredentials = process.env.TEST_ENV === 'uk'
    ? credentials.ukManager
    : credentials.manager;

  await page.goto('/login');
  await loginPage.login(
    loginCredentials.username,
    loginCredentials.password
  );

  await page.goto(targetEnvironment.assetsPath);
  await expect(page.getByRole('heading', { name: 'Assets', exact: true })).toBeVisible();
  await page.context().storageState({ path: authFile });
});
