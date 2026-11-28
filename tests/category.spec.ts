import { test, expect } from '@playwright/test';
import { categories } from '../test-data/category';

test.describe('Categories', () => {
    for (const category of categories) {
        test(`${category.name} link opens ${category.path}`, async ({ page }) => {
            await page.goto('/');
            await page.getByRole('button', { name: 'Categories'}).click();
            await page.getByRole('link', { name: category.name, exact: true}).click();
            await expect(page).toHaveURL(category.path);
        });
    }
});