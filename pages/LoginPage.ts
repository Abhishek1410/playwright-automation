import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { error } from 'node:console';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Locators
  usernameInput = this.page.locator('#username');
  passwordInput = this.page.locator('#password');
  loginButton = this.page.locator('#submit');
  errorMessage = this.page.locator('#error');
  successTitle = this.page.locator('h1.post-title');
  logoutButton = this.page.locator('//a[text()="Log out"]');

  // Actions
  async openLoginPage() {
    await this.navigate('/practice-test-login/');
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  // Validations
  async verifyLoginSuccess() {
    await expect(this.successTitle).toHaveText('Logged In Successfully');
    await expect(this.page).toHaveURL(/.*practicetestautomation.com\/logged-in-successfully/);
    await expect(this.logoutButton).toBeVisible();
  }

  async verifyLoginFailure() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(/Your username is invalid!|Your password is invalid!/);
  }

  async logout() {
    await this.click(this.logoutButton);
  }
}
