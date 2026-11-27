import { test, expect } from '@playwright/test';

test.describe('Smoke', () => {
    test('home page loads', async ({ page }) => {
        await page.goto('/');

        await expect(page).toHaveTitle(/Practice Software Testing/);
        await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
    });

    test('sign in link opens the login page', async ({ page }) => {
        await page.goto('/');

        await page.getByRole('link', { name: 'Sign in' }).click();

        await expect(page).toHaveURL(/\/auth\/login/);
    });
});