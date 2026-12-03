import { test, expect } from '@playwright/test';
import { ProductsResponse } from '../../types/product';
import { request } from 'http';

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
    const response = await request.get(`${process.env.API_URL}/products`);
    expect(response.ok()).toBe(true);

    const body: ProductsResponse = await response.json();
    const products = body.data;

    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => p.price > 0)).toBe(true);
  });

  for (const sortCase of sortCases) {
    test(`sort products by ${sortCase.order} prices`, async ({ request }) => {
      const response = await request.get(
        `${process.env.API_URL}/products?sort=price,${sortCase.order}`,
      );
      expect(response.ok()).toBe(true);

      const body: ProductsResponse = await response.json();
      const products = body.data;

      expect(products.length).toBeGreaterThan(0);

      const prices = products.map((p) => p.price);
      const expected = [...prices].sort(sortCase.compare);

      expect(prices).toEqual(expected);
    });
  }

  test('search returns only matching products', async ({ request }) => {
    const query = 'pliers';
    const response = await request.get(`${process.env.API_URL}/products/search?q=${query}`);
    expect(response.ok()).toBe(true);

    const body: ProductsResponse = await response.json();
    const products = body.data;

    expect(products.length).toBeGreaterThan(0);

    const nonMatching = products.filter((p) => !p.name.toLowerCase().includes(query));
    expect(nonMatching).toEqual([]);
  });

  test('search results belong to the searched category', async ({ request }) => {
    const query = 'pliers';
    const response = await request.get(`${process.env.API_URL}/products/search?q=${query}`);
    expect(response.ok()).toBe(true);

    const body: ProductsResponse = await response.json();
    const products = body.data;

    expect(products.length).toBeGreaterThan(0);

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
