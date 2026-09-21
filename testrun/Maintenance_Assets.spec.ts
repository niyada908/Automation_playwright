
import { test, expect } from '@playwright/test';

import MaintenancePage from '../pages/MaintenancePage';

let maintenancePage: MaintenancePage;

test.beforeEach(async ({ page }) => {
  maintenancePage = new MaintenancePage(page);

  await maintenancePage.navigateToAssets();
});

test('TC01 - C-326 - Manager switches the asset list between list and grid view', async () => {

  await maintenancePage.switchToGridView();
  await expect.poll(() => maintenancePage.isGridLayout()).toBe(true);

  await maintenancePage.switchToListView();
  await expect.poll(() => maintenancePage.isListLayout()).toBe(true);

});

test('TC02 - C-327 - Manager searches the asset list by name', async () => {

  await expect(maintenancePage.assetCount).toBeVisible();

  const matchingAsset = await maintenancePage.searchAssetsByName('alina');

  await expect(maintenancePage.assetSearch).toHaveValue('alina');
  await expect(maintenancePage.visibleAssetNames).toHaveCount(1);
  await expect(matchingAsset.first()).toBeVisible();
  await expect(matchingAsset.first()).toContainText('alina');

});

test('TC03 - C-328 - Manager cannot find an asset when searching a name that does not exist', async () => {
  const noMatch = 'asset-that-does-not-exist';

  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();

  await maintenancePage.assetSearch.fill(noMatch);
  await maintenancePage.assetSearch.press('Enter');

  await expect(maintenancePage.assetSearch).toHaveValue(noMatch);
  await expect(maintenancePage.visibleAssetNames).toHaveCount(0);
  await expect(maintenancePage.emptyAssetState).toBeVisible();

});

test('TC04 - C-329 - Manager sorts the asset list', async () => {

  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();
  await expect(maintenancePage.visibleAssetNames.first()).toBeVisible();

  const sortOptions = [
    { field: 'name' as const, direction: 'ascending' as const },
    { field: 'code' as const, direction: 'ascending' as const },
    { field: 'name' as const, direction: 'descending' as const },
    { field: 'code' as const, direction: 'descending' as const },
  ];

  for (const { field, direction } of sortOptions) {
    await maintenancePage.navigateToAssets();
    await maintenancePage.sortAssetsBy(field, direction);

    await expect.poll(
      async () => {
        const values = field === 'name'
          ? await maintenancePage.getVisibleAssetNames()
          : await maintenancePage.getVisibleAssetCodes();
        const expectedValues = [...values].sort((firstValue, secondValue) =>
          (() => {
            const firstNumber = Number(firstValue);
            const secondNumber = Number(secondValue);
            const bothNumeric = Number.isFinite(firstNumber) && Number.isFinite(secondNumber)
              && firstValue.trim() !== '' && secondValue.trim() !== '';
            const comparison = bothNumeric
              ? firstNumber - secondNumber
              : firstValue.toLowerCase().localeCompare(secondValue.toLowerCase());

            return direction === 'ascending' ? comparison : -comparison;
          })()
        );

        return values.length > 1 && JSON.stringify(values) === JSON.stringify(expectedValues);
      },
      { timeout: 15000 }
    ).toBe(true);
  }

});

test('TC05 - C-330 - Manager filters assets by type location owner and status', async () => {

  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();
  const initialAssetCount = await maintenancePage.assetCards.count();

  await maintenancePage.openAssetFilter();
  await expect(maintenancePage.assetTypeFilter).toBeVisible();
  await expect(maintenancePage.assetLocationFilter).toBeVisible();
  await expect(maintenancePage.assetOwnerFilter).toBeVisible();
  await expect(maintenancePage.assetStatusFilter).toBeVisible();

  await maintenancePage.filterAssetsByTypeLocationOwnerAndStatus();

  await expect.poll(() => maintenancePage.assetCards.count()).toBeLessThan(initialAssetCount);
  const filteredCardTexts = await maintenancePage.assetCards.allTextContents();
  expect(filteredCardTexts.length).toBeGreaterThan(0);
  expect(filteredCardTexts.every((cardText) => cardText.includes('Typetest'))).toBe(true);

});

test('TC06 - C-331 - Manager clears an applied asset filter', async () => {

  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();

  const initialAssetCount = await maintenancePage.assetCards.count();

  await maintenancePage.openAssetFilter();
  await maintenancePage.applyFilterValuesAndClose();

  await expect.poll(() => maintenancePage.assetCards.count()).toBeLessThan(initialAssetCount);

  await maintenancePage.reopenAssetFilterAndReset();

  await expect(maintenancePage.filterModal).toBeHidden();
  await expect.poll(() => maintenancePage.assetCards.count()).toBe(initialAssetCount);
  await expect(maintenancePage.assetCount).toBeVisible();

});

test('TC07 - C-333 - Manager copies an asset from the row kebab', async () => {
  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();

  const sourceName = (await maintenancePage.assetCards.first().locator('h4').innerText())
    .replace(/^Asset name\s*/i, '')
    .trim();
  await maintenancePage.openCopyAssetFromFirstRow();

  const copyModal = maintenancePage.page.locator('#copy-asset-pop');
  const runId = Date.now();
  const copyName = `${sourceName}-TC07-${runId}`;
  const copyCode = `TC07-${runId}`;
  await expect(copyModal.locator('#copynameInput')).toHaveValue(`${sourceName}-Copy`);
  await copyModal.locator('#copycodeInput').fill(copyCode);
  await copyModal.locator('#copynameInput').fill(copyName);
  await copyModal.locator('#storeAssetCopy').click();

  await expect(copyModal).toBeHidden({ timeout: 30000 });
  await maintenancePage.navigateToAssets();
  const copiedAsset = await maintenancePage.searchAssetsByName(copyName);
  await expect(copiedAsset.first()).toBeVisible();
});

test('TC08 - C-332 - Manager generates a QR code for an asset from the list with asset code', async () => {
  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();

  const { assetCode, qrModal } = await maintenancePage.openQrForFirstAsset();

  await expect(qrModal).toContainText(assetCode);
  await expect(qrModal).toContainText(/scan the qr code/i);
  await expect(qrModal.locator('#qr_code, canvas, svg, img').first()).toBeAttached();
});

test('TC09 - C-334 - Manager adds a company asset with the required fields', async () => {
  await expect(maintenancePage.assetsHeading).toBeVisible();
  await expect(maintenancePage.assetCount).toBeVisible();

  const runId = Date.now();
  const assetName = `TC09 Company Asset ${runId}`;
  const assetCode = `TC09-${runId}`;

  await maintenancePage.openCreateAssetPanel();
  const addAssetPanel = maintenancePage.page.locator('#add-asset-pop');

  await expect(addAssetPanel).toBeVisible();
  await addAssetPanel.locator('#name_createInput').fill(assetName);
  await addAssetPanel.locator('#asset_type_createInput').selectOption({ label: 'asset type' });
  await addAssetPanel.locator('#codeInput').fill(assetCode);
  await expect(addAssetPanel.locator('#company_asset_create')).toBeChecked();
  await addAssetPanel.locator('#storeAsset').click();

  await expect(addAssetPanel).toBeHidden({ timeout: 30000 });
  await maintenancePage.navigateToAssets();
  const createdAsset = await maintenancePage.searchAssetsByName(assetName);
  await expect(createdAsset.first()).toBeVisible();

  const createdAssetHref = await createdAsset.first().locator('xpath=ancestor::a[1]').getAttribute('href');
  await maintenancePage.page.goto(createdAssetHref!);
  await expect(maintenancePage.page.locator('#asset-status-sec').getByText('Status', { exact: true })).toBeVisible();
  await expect(maintenancePage.page.locator('#asset-status-btn')).toHaveText(/Active/);
});

test('TC10 - C-335 - Manager cannot add an asset without a name', async () => {
  const addAssetPanel = maintenancePage.page.locator('#add-asset-pop');
  const assetCode = `TC335-${Date.now()}`;

  await test.step('Open the Add Asset panel', async () => {
    await expect(maintenancePage.assetsHeading).toBeVisible();
    await expect(maintenancePage.assetCount).toBeVisible();
    await maintenancePage.openCreateAssetPanel();
    await expect(addAssetPanel).toBeVisible();
  });

  await test.step('Submit an asset with type and code but no name', async () => {
    await addAssetPanel.locator('#asset_type_createInput').selectOption({ label: 'asset type' });
    await addAssetPanel.locator('#codeInput').fill(assetCode);
    await expect(addAssetPanel.locator('#company_asset_create')).toBeChecked();
    await addAssetPanel.locator('#storeAsset').click();
  });

  await test.step('Verify the inline name error and warning toast', async () => {
    const nameError = addAssetPanel.locator('#name_createError');
    await expect(nameError).toBeVisible();
    await expect(nameError).toHaveText('The name field is required.');
    await expect(addAssetPanel).toBeVisible();
    const warningToast = maintenancePage.page.locator('.toast:visible');
    await expect(warningToast).toBeVisible();
    await expect(warningToast).toContainText('Please fill out all mandatory fields');
  });
});

