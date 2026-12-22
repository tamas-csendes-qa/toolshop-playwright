import { test, expect } from '@playwright/test';
import { ProductGrid } from '../../pages/components/ProductGrid';

test('the card shows the price and the img', async ({ page }) => {
  const grid = new ProductGrid(page);

  await page.goto('/');

  const productCard = grid.productCard('Claw Hammer with Shock Reduction Grip');
  await expect(productCard.price()).toHaveText('$13.41');
  await expect(productCard.image()).toBeVisible();
});
