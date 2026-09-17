import { type Locator, type Page } from '@playwright/test';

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
}
