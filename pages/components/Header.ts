import { Page, Locator } from '@playwright/test';

export class Header {
  private readonly root: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('navigation');
  }

  async goTo(linkName: string) {
    await this.root.getByRole('link', { name: linkName }).click();
  }

  async openCategory(categoryName: string) {
    await this.root.getByRole('button', { name: 'Categories' }).click();
    await this.root.getByRole('link', { name: categoryName, exact: true }).click();
  }

  signInLink() {
    return this.root.getByRole('link', { name: 'Sign in' });
  }
}
