import { test, expect } from '@playwright/test';
import { Header } from '../../pages/components/Header';

test.describe('Smoke', () => {
  test('home page loads', async ({ page }) => {
    const header = new Header(page);

    await page.goto('/');

    await expect(page).toHaveTitle(/Practice Software Testing/);

    await expect(header.signInLink()).toBeVisible();
  });

  test('sign in link opens the login page', async ({ page }) => {
    const header = new Header(page);

    await page.goto('/');

    await header.signInLink().click();

    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
