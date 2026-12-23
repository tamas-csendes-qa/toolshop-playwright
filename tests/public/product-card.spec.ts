import { test, expect } from '@playwright/test';
import { ProductGrid } from '../../pages/components/ProductGrid';
import { ProductsResponse } from '../../types/product';
import { request } from 'http';

test('the card shows the price and the img', async ({ page }) => {
  const grid = new ProductGrid(page);

  await page.goto('/');

  const productCard = grid.productCard('Claw Hammer with Shock Reduction Grip');
  await expect(productCard.price()).toHaveText('$13.41');
  await expect(productCard.image()).toBeVisible();
});

test('the in stock card does not show the label', async ({ page }) => {
  const grid = new ProductGrid(page);

  await page.goto('/');

  const productCard = grid.productCard('Pliers');
  await expect(productCard.outOfStockLabel()).toBeHidden();
});

//közös API, UI teszt.
// 1. kérd le az API-ról a termékeket (az első oldal elég, az a főoldalon is látszik)
// 2. keresd meg az első terméket, ami NINCS raktáron (find)
// 3. ha nincs ilyen termék → a teszt ne bukjon el értelmetlenül (gondold végig, mit csinálj!)
// 4. nyisd meg a főoldalt
// 5. a ProductGrid-del válaszd ki a kártyát a termék NEVE alapján
// 6. ellenőrizd, hogy látszik az "Out of stock" felirat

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
