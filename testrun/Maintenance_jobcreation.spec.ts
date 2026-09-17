import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import MaintenancePage from '../pages/MaintenancePage';
import maintenanceData from '../testdata/maintenanceData';
import credentials from '../testdata/credential';

test('TC01 - Create Maintenance Request', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const maintenancePage = new MaintenancePage(page);

  await page.goto('/login');
  await loginPage.login(credentials.superAdmin.username, credentials.superAdmin.password);

  await maintenancePage.navigateToMaintenance();
  await maintenancePage.clickRaiseRequest();
  await maintenancePage.createMaintenanceRequest(maintenanceData.createRequest);
});

test('TC02 - Create Multiple Site Maintenance Request', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const maintenancePage = new MaintenancePage(page);

  await page.goto('/login');
  await loginPage.login(credentials.superAdmin.username, credentials.superAdmin.password);

  await maintenancePage.navigateToMaintenance();
  await maintenancePage.clickRaiseRequest();
  await maintenancePage.createMultipleSiteRequest(maintenanceData.multipleRequest);
});

test('TC03 - C-807 - Manager cannot raise a job without a title', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const maintenancePage = new MaintenancePage(page);

  await page.goto('/login');
  await loginPage.login(credentials.manager.username, credentials.manager.password);

  await maintenancePage.navigateToMaintenance();
  await maintenancePage.clickRaiseRequest();
  await maintenancePage.createJobWithoutTitle(maintenanceData.createJobWithoutTitle);

  await expect(maintenancePage.mandatoryFieldsMessage).toBeVisible();
  await expect(maintenancePage.mandatoryFieldsMessage).toHaveText('Please fill all mandatory fields!');
});
