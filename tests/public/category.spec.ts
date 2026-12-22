import { test, expect } from '@playwright/test';
import { categories } from '../../test-data/category';
import { Header } from '../../pages/components/Header';

test.describe('Categories', () => {
  for (const category of categories) {
    test(`${category.name} link opens ${category.path}`, async ({ page }) => {
      const header = new Header(page);

      await page.goto('/');
      await header.openCategory(category.name);
      await expect(page).toHaveURL(category.path);
    });
  }
});
