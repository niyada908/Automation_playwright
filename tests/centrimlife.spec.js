import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://stage2.centrim.com.au/login');
  await page.locator('#identity').click();
  await page.locator('#identity').click();
  await page.locator('#identity').fill('superadmin');
  await page.locator('#identity').press('Enter');
  await page.locator('#identity').press('CapsLock');
  await page.locator('#password').fill('M');
  await page.locator('#password').press('CapsLock');
  await page.locator('#password').fill('Meera@123#');
  await page.getByRole('button', { name: 'Log In' }).click();
// Expand the parent menu first
// Target the sidebar menu item precisely
await page.locator('span.menu-title:has-text("Maintenance")').click();
await page.goto('https://stage2.centrim.com.au/maintenance');

  await page.locator('a.create-btn[data-title="Raise New Request"]').click();
  await page.getByRole('link', { name: 'Raise New Request' }).click();
  await page.locator('#request_titleInput').click();
  await page.locator('#request_titleInput').fill('job');
  await page.locator('#select2-typeInput-container').click();
  await page.getByRole('option', { name: 'aanewtype' }).click();
  await page.locator('#storeMaintenanceRequest label').filter({ hasText: 'Low' }).click();
  await page.locator('#select2-hazardInput-container').click();
  await page.getByRole('option', { name: 'Yes' }).click();
  await page.getByRole('list').filter({ hasText: /^$/ }).click();
  await page.getByRole('option', { name: 'admin assign' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
});


