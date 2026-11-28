import { test, expect } from '@playwright/test';
import { navLinks } from '../test-data/navigation';

test.describe('Navigation', () => {
    for (const link of navLinks) {
        test(`${link.name} link opens ${link.path}`, async ({ page }) => {
            await page.goto('/');
            await page.getByRole('link', { name: link.name }).click();
            await expect(page).toHaveURL(link.path);
        });
    };
});