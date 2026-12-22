import { test, expect } from '@playwright/test';
import { navLinks } from '../../test-data/navigation';
import { Header } from '../../pages/components/Header';

test.describe('Navigation', () => {
  for (const link of navLinks) {
    test(`${link.name} link opens ${link.path}`, async ({ page }) => {
      const header = new Header(page);

      await page.goto('/');
      await header.goTo(link.name);
      await expect(page).toHaveURL(link.path);
    });
  }
});
