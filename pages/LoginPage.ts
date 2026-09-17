import { type Locator, type Page } from '@playwright/test';

export default class LoginPage {
  page: Page;
  usernameTextbox: Locator;
  nextButton: Locator;
  passwordTextbox: Locator;
  loginButton: Locator;
  invalidUsernameError: Locator;
  invalidPasswordError: Locator;
  blankUsernameError: Locator;
  blankPasswordError: Locator;
  showHidePasswordIcon: Locator;
  forgotPasswordLink: Locator;
  resetButton: Locator;
  resetSuccessMessage: Locator;
  backToLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameTextbox = page.locator('#identity');
    this.nextButton = page.getByRole('link', { name: 'Next' });
    this.passwordTextbox = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.invalidUsernameError = page.getByText('Please enter valid username');
    this.invalidPasswordError = page.getByText('Invalid Credentials');
    this.blankUsernameError = page.getByText('Email or username cannot be empty');
    this.blankPasswordError = page.getByText('Please enter valid password.');
    this.showHidePasswordIcon = page.locator('.toggle-password');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your Password' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.resetSuccessMessage = page.getByText('An email has been sent to your registered email.');
    this.backToLoginLink = page.getByRole('link', { name: 'Back to login' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameTextbox.fill(username);
    await this.nextButton.click();
    await this.passwordTextbox.waitFor();
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameTextbox.fill(username);
  }

  async clickNext(): Promise<void> {
    await this.nextButton.click();
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordTextbox.waitFor();
    await this.passwordTextbox.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async verifyInvalidUsernameError(): Promise<void> {
    await this.invalidUsernameError.waitFor();
  }

  async verifyInvalidPasswordError(): Promise<void> {
    await this.invalidPasswordError.waitFor();
  }

  async verifyBlankUsernameError(): Promise<void> {
    await this.blankUsernameError.waitFor();
  }

  async verifyBlankPasswordError(): Promise<void> {
    await this.blankPasswordError.waitFor();
  }

  async clickShowHidePassword(): Promise<void> {
    await this.showHidePasswordIcon.click();
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickReset(): Promise<void> {
    await this.resetButton.click();
  }

  async clickBackToLogin(): Promise<void> {
    await this.backToLoginLink.click();
  }
}
