import { test, expect } from '@playwright/test';

test.use({ storageState: 'playwright/.auth/customer.json' });

test('logged-in customer can open the account page', async ({ page }) => {
  await page.goto('/account');
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
});
