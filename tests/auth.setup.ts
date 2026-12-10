import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const authFile = 'playwright/.auth/customer.json';

setup('authenticate as customer', async ({ page }) => {
  await page.goto('/auth/login');
  await page.getByLabel('Email address').fill(process.env.CUSTOMER_EMAIL!);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.CUSTOMER_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('/account');
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
