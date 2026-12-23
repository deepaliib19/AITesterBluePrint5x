import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly rememberMe: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByRole('textbox', { name: /email|username/i })
      .or(page.getByPlaceholder(/email|username/i));
    this.password = page.getByLabel(/password/i)
      .or(page.getByPlaceholder(/password/i));
    this.submit = page.getByRole('button', { name: /log in|login|sign in/i });
    this.rememberMe = page.getByRole('checkbox', { name: /remember/i });
  }

  async open(): Promise<void> {
    await this.page.goto('/#/login');
  }

  async isLoaded(): Promise<boolean> {
    return (await this.email.count()) > 0 && (await this.password.count()) > 0;
  }

  async login(email: string, password: string): Promise<void> {
    await expect(this.email.first()).toBeVisible();
    await this.email.first().fill(email);
    await expect(this.password.first()).toBeVisible();
    await this.password.first().fill(password);
    await expect(this.submit.first()).toBeVisible();
    await this.submit.first().click();
  }

  async setRememberMe(checked: boolean): Promise<void> {
    if ((await this.rememberMe.count()) === 0) {
      throw new Error('Remember-me checkbox is not observable on this login page.');
    }
    await this.rememberMe.first().setChecked(checked);
  }

  async validationFeedback(): Promise<string> {
    const alerts = this.page.getByRole('alert');
    if ((await alerts.count()) > 0) {
      return (await alerts.first().innerText()).trim();
    }
    return '';
  }
}
