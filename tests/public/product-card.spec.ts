import { test, expect } from '@playwright/test';
import { ProductGrid } from '../../pages/components/ProductGrid';
import { ProductsResponse } from '../../types/product';

test('the card shows the price and the img', async ({ page }) => {
  const grid = new ProductGrid(page);

  await page.goto('/');

  const productCard = grid.productCard('Claw Hammer with Shock Reduction Grip');
  await expect(productCard.price()).toHaveText('$13.41');
  await expect(productCard.image()).toBeVisible();
});

test('the in stock card does not show the label', async ({ request, page }) => {
  const response = await request.get(`${process.env.API_URL}/products`);
  expect(response.ok()).toBe(true);

  const body: ProductsResponse = await response.json();
  const products = body.data;

  expect(products.length).toBeGreaterThan(0);

  const inStock = products.find((p) => p.in_stock);

  if (!inStock) {
    test.skip(true, 'No in stock product on the first page');
    return;
  }

  await page.goto('/');
  const grid = new ProductGrid(page);
  const productCard = grid.productCard(inStock.name);
  await expect(productCard.name()).toHaveText(inStock.name);
  await expect(productCard.outOfStockLabel()).toBeHidden();
});

test('out of stock product card shows the label', async ({ request, page }) => {
  const response = await request.get(`${process.env.API_URL}/products`);
  expect(response.ok()).toBe(true);

  const body: ProductsResponse = await response.json();
  const products = body.data;

  expect(products.length).toBeGreaterThan(0);

  const outOfStock = products.find((p) => !p.in_stock);

  if (!outOfStock) {
    test.skip(true, 'No out of stock product on the first page');
    return;
  }

  await page.goto('/');
  const grid = new ProductGrid(page);
  const productCard = grid.productCard(outOfStock.name);
  await expect(productCard.outOfStockLabel()).toBeVisible();
});
