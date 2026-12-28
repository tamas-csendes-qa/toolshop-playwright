import { test, expect } from '@playwright/test';
import { ProductGrid } from '../../pages/components/ProductGrid';
import { getProducts } from '../../helpers/products-api';

test('the card shows the price and the image', async ({ request, page }) => {
  const grid = new ProductGrid(page);
  const products = await getProducts(request, '/products');
  const firstProduct = products[0];

  await page.goto('/');

  const productCard = grid.productCard(firstProduct.name);
  await expect(productCard.price()).toHaveText(`$${firstProduct.price.toFixed(2)}`);
  await expect(productCard.image()).toBeVisible();
});

test('the in stock card does not show the label', async ({ request, page }) => {
  const products = await getProducts(request, '/products');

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
  const products = await getProducts(request, '/products');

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
