import { test, expect } from '@playwright/test';
import { getProducts } from '../../helpers/products-api';

interface SortCase {
  order: 'asc' | 'desc';
  compare: (a: number, b: number) => number;
}

const sortCases: SortCase[] = [
  { order: 'asc', compare: (a, b) => a - b },
  { order: 'desc', compare: (a, b) => b - a },
];

test.describe('Products API', () => {
  test('returns products with positive prices', async ({ request }) => {
    const products = await getProducts(request, '/products');

    expect(products.every((p) => p.price > 0)).toBe(true);
  });

  for (const sortCase of sortCases) {
    test(`sort products by ${sortCase.order} prices`, async ({ request }) => {
      const products = await getProducts(request, `/products?sort=price,${sortCase.order}`);

      const prices = products.map((p) => p.price);
      const expected = [...prices].sort(sortCase.compare);

      expect(prices).toEqual(expected);
    });
  }

  test('search returns only matching products', async ({ request }) => {
    const query = 'pliers';

    const products = await getProducts(request, `/products/search?q=${query}`);

    const nonMatching = products.filter((p) => !p.name.toLowerCase().includes(query));
    expect(nonMatching).toEqual([]);
  });

  test('search results belong to the searched category', async ({ request }) => {
    const query = 'pliers';
    const products = await getProducts(request, `/products/search?q=${query}`);

    const counts = products.reduce(
      (acc, p) => {
        const key = p.category.name;
        acc[key] = (acc[key] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    expect(Object.keys(counts)).toEqual(['Pliers']);

    expect(counts['Pliers']).toBe(products.length);
  });
});
