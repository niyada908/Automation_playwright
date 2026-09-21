import { expect, type Locator, type Page } from '@playwright/test';

import { targetEnvironment } from '../config/environment';

export default class MaintenancePage {
  page: Page;
  raiseRequestButton: Locator;
  raiseNewRequestLink: Locator;
  requestTitle: Locator;
  typeDropdown: Locator;
  priorityLow: Locator;
  hazardDropdown: Locator;
  assigneeSearch: Locator;
  mandatoryFieldsMessage: Locator;
  submitButton: Locator;
  assetsHeading: Locator;
  assetSearch: Locator;
  assetCount: Locator;
  visibleAssetNames: Locator;
  emptyAssetState: Locator;
  filterModal: Locator;
  assetTypeFilter: Locator;
  assetLocationFilter: Locator;
  assetOwnerFilter: Locator;
  assetStatusFilter: Locator;
  applyAssetFilterButton: Locator;
  sortButton: Locator;
  filterButton: Locator;
  gridViewButton: Locator;
  listViewButton: Locator;
  assetCards: Locator;
  gridView: Locator;

  constructor(page: Page) {
    this.page = page;

    this.raiseRequestButton = page.locator('a.create-btn[data-title="Raise New Request"]');
    this.raiseNewRequestLink = page.getByRole('link', { name: 'Raise New Request' });
    this.requestTitle = page.locator('#request_titleInput');
    this.typeDropdown = page.locator('#select2-typeInput-container');
    this.priorityLow = page.locator('#storeMaintenanceRequest label').filter({ hasText: 'Low' });
    this.hazardDropdown = page.locator('#select2-hazardInput-container');
    this.assigneeSearch = page.getByRole('searchbox', { name: 'Select staff' });
    this.mandatoryFieldsMessage = page.locator('div.toast-message');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.assetsHeading = page.getByRole('heading', { name: 'Assets', exact: true });
    this.assetSearch = page.getByRole('textbox', { name: 'Search...' });
    this.assetCount = page.locator('p').filter({ hasText: /assets/ }).first();
    this.visibleAssetNames = page.locator('h4.ast-name:visible');
    this.emptyAssetState = page
      .locator('main')
      .getByText(/no (assets|results|data|records)/i)
      .first();
    this.filterModal = page.locator('#asset-list-filter-pop');
    this.assetTypeFilter = page.locator('#filterByAssetType');
    this.assetLocationFilter = page.locator('#filterByAssetLocation');
    this.assetOwnerFilter = page.locator('#filterByCompanyAssets');
    this.assetStatusFilter = page.locator('#filterByStatus');
    this.applyAssetFilterButton = page.locator('#filter-btn');
    this.sortButton = page.locator('button[data-title="Sort by"]');
    this.filterButton = page.locator('button[data-target="#asset-list-filter-pop"]');
    this.gridViewButton = page.locator('button.grid-view-btn');
    this.listViewButton = page.locator('button.list-view-btn');
    this.assetCards = page.locator('a[href*="/asset-detail/"]:visible, a[href*="/asset/"]:visible');
    this.gridView = this.assetsHeading;
  }

  async navigateToMaintenance(): Promise<void> {
    await this.page.goto('/maintenance');
  }

  async clickRaiseRequest(): Promise<void> {
    await this.raiseRequestButton.click();
    await this.raiseNewRequestLink.click();
  }

  async createMaintenanceRequest(data: {
    title: string;
    type: string;
    hazard: string;
    assignee: string;
  }): Promise<void> {
    await this.requestTitle.fill(data.title);
    await this.typeDropdown.click();
    await this.page.getByRole('option', { name: data.type }).click();
    await this.priorityLow.click();
    await this.hazardDropdown.click();
    await this.page.getByRole('option', { name: data.hazard }).click();
    await this.assigneeSearch.click();
    await this.assigneeSearch.fill(data.assignee);
    await this.page
      .locator('.select2-results__option')
      .filter({ hasText: data.assignee })
      .first()
      .click();
    await this.submitButton.click();
  }

  async createMultipleSiteRequest(data: {
    title: string;
    type: string;
    priority: string;
    outOfOrder: string;
    site: string;
    description: string;
  }): Promise<void> {
    await this.page.getByRole('link', { name: 'Raise Requests for Multiple' }).click();
    await this.page.locator('#request_titleInput-msr').fill(data.title);
    await this.page.locator('#select2-typeInput-msr-container').click();
    await this.page.getByRole('option', { name: data.type }).click();
    await this.page.locator('#storeMaintenanceRequest-msr label').filter({ hasText: data.priority }).click();
    await this.page.locator('#select2-outOfOrderInput-msr-container').click();
    await this.page.getByRole('option', { name: data.outOfOrder }).click();
    await this.page.getByRole('list').filter({ hasText: /^$/ }).click();
    await this.page.getByRole('option', { name: data.site }).click();
    await this.page.locator('#descriptionInput-msr').fill(data.description);
    await this.submitButton.click();
  }

  async createJobWithoutTitle(data: { type: string }): Promise<void> {
    await this.typeDropdown.click();
    await this.page.getByRole('option', { name: data.type }).click();
    await this.submitButton.click();
  }
//Assets
  async navigateToAssets() {
    await this.page.goto(targetEnvironment.assetsPath);
  await this.assetsHeading.waitFor({ state: 'visible' });
    await this.assetCount.waitFor({ state: 'visible', timeout: 30000 });
}

async openCreateAssetPanel(): Promise<void> {
  await this.page.locator('#create-asset-list').click({ force: true });
  await this.page.locator('#name_createInput').waitFor({ state: 'visible', timeout: 15000 });
}

async switchToGridView() {
  await this.gridViewButton.click();
  await this.gridView.waitFor({ state: 'visible', timeout: 30000 });
}

async switchToListView() {
  await this.listViewButton.click();
  await this.gridView.waitFor({ state: 'visible', timeout: 30000 });
}

async isGridLayout(): Promise<boolean> {
  const firstCard = await this.assetCards.nth(0).boundingBox();
  const secondCard = await this.assetCards.nth(1).boundingBox();

  return firstCard !== null && secondCard !== null && Math.abs(firstCard.y - secondCard.y) < 2;
}

async isListLayout(): Promise<boolean> {
  const firstCard = await this.assetCards.nth(0).boundingBox();
  const secondCard = await this.assetCards.nth(1).boundingBox();

  return firstCard !== null && secondCard !== null && secondCard.y > firstCard.y + 2;
}

async sortAssetsBy(
  field: 'name' | 'code',
  direction: 'ascending' | 'descending'
): Promise<void> {
  await this.sortButton.click();
  const order = direction === 'ascending' ? 'ASC' : 'DESC';

  const sortOption = this.page.locator(
    `button.order_filter[data-sort="${field}"][data-order="${order}"]`
  );

  await sortOption.click();
  await expect(sortOption).toHaveClass(/active/, { timeout: 15000 });

  await this.sortButton.click();
  await expect(sortOption).toBeVisible();
  await expect(sortOption).toHaveClass(/active/);
  await this.sortButton.click();

  await this.assetCount.waitFor({ state: 'visible', timeout: 30000 });
}

async openAssetFilter(): Promise<void> {
  await this.filterButton.click();
  await expect(this.filterModal).toBeVisible();
}

async filterAssetsByTypeLocationOwnerAndStatus(): Promise<void> {
  await this.assetTypeFilter.selectOption({ label: 'test' });
  await this.assetLocationFilter.selectOption({ label: 'All locations' });
  await this.assetOwnerFilter.selectOption({ label: 'Company' });
  await this.assetStatusFilter.selectOption({ label: 'Active' });
  await expect(this.assetTypeFilter).toHaveValue('952');
  await expect(this.assetLocationFilter).toHaveValue('0');
  await expect(this.assetOwnerFilter).toHaveValue('1');
  await expect(this.assetStatusFilter).toHaveValue('1');
  await this.applyAssetFilterButton.click();
  await expect(this.filterModal).toBeHidden();
  await this.assetCount.waitFor({ state: 'visible', timeout: 30000 });
}

async applyFilterValuesAndClose(): Promise<void> {
  await this.assetTypeFilter.selectOption({ label: 'test' });
  await this.assetLocationFilter.selectOption({ label: 'All locations' });
  await this.assetOwnerFilter.selectOption({ label: 'Company' });
  await this.assetStatusFilter.selectOption({ label: 'Active' });
  await this.applyAssetFilterButton.click();
  await expect(this.filterModal).toBeHidden();
}

async reopenAssetFilterAndReset(): Promise<void> {
  await this.filterButton.click();
  await expect(this.filterModal).toBeVisible();

  await this.assetTypeFilter.selectOption({ index: 0 });
  await this.assetLocationFilter.selectOption({ index: 0 });
  await this.assetOwnerFilter.selectOption({ index: 0 });
  await this.assetStatusFilter.selectOption({ index: 0 });

  await this.applyAssetFilterButton.click();
  await expect(this.filterModal).toBeHidden();
}

async openCopyAssetFromFirstRow(): Promise<void> {
  const firstAsset = this.assetCards.first();
  await expect(firstAsset).toBeVisible();

  const assetRow = firstAsset.locator('..');
  const kebabButton = assetRow.locator('.ast-opt-drop-btn').first();
  const copyOption = assetRow.locator('button.copyAsset_det, a.copyAsset_det, button[data-target="#copy-asset-pop"], a[data-target="#copy-asset-pop"]').first();

  await kebabButton.click();
  await copyOption.click();

  const copyModal = this.page.locator('#copy-asset-pop, [role="dialog"]').filter({ hasText: /copy asset/i }).first();
  await expect(copyModal).toBeVisible();
  await expect(this.page.getByRole('heading', { name: /copy asset/i })).toBeVisible();
}

async openQrForFirstAsset(): Promise<{ assetCode: string; qrModal: Locator }> {
  const firstAsset = this.assetCards.first();
  await expect(firstAsset).toBeVisible();
  const assetCode = ((await firstAsset.locator('p').filter({ hasText: /^Code/ }).innerText())
    .replace(/^Code\s*/i, '')).trim();
  await this.page.locator('button.locationQrcodeOnlyasset').first().click();

  const qrModal = this.page.locator('#qr_single');
  await expect(qrModal).toBeAttached();

  return { assetCode, qrModal };
}

async getVisibleAssetNames(): Promise<string[]> {
  return this.assetCards.evaluateAll((cards) => cards
    .map((card, index) => ({
      index,
      value: card.querySelector('h4')?.textContent?.replace(/^Asset name\s*/i, '').trim() ?? '',
      top: card.getBoundingClientRect().top,
      left: card.getBoundingClientRect().left,
    }))
    .sort((firstCard, secondCard) => firstCard.top - secondCard.top || firstCard.left - secondCard.left || firstCard.index - secondCard.index)
    .map((card) => card.value));
}

async getVisibleAssetCodes(): Promise<string[]> {
  return this.assetCards.evaluateAll((cards) => cards
    .map((card, index) => {
    const paragraphs = Array.from(card.querySelectorAll('p')) as Array<{ textContent: string | null }>;
    const code = paragraphs
      .find((paragraph) => paragraph.textContent?.trim().startsWith('Code'));

      return {
        index,
        value: code?.textContent?.replace(/^Code\s*/i, '').trim() ?? '',
        top: card.getBoundingClientRect().top,
        left: card.getBoundingClientRect().left,
      };
    })
    .sort((firstCard, secondCard) => firstCard.top - secondCard.top || firstCard.left - secondCard.left || firstCard.index - secondCard.index)
    .map((card) => card.value));
}

async searchAssetsByName(assetName: string): Promise<Locator> {
  await this.assetSearch.fill(assetName);
  await this.assetSearch.press('Enter');
  const assetResult = this.page.locator('h4').filter({ hasText: assetName });
  await assetResult.first().waitFor({ state: 'visible' });
  return assetResult;
}
}
