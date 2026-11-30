import { test, expect } from '@playwright/test';
import { ProductsResponse } from '../../types/product';

interface SortCase {
    order: 'asc' | 'desc';
    compare: (a: number, b: number) => number;
}

const sortCases: SortCase[] = [
    { order: 'asc', compare: (a, b) => a - b },
    { order: 'desc', compare: (a, b) => b - a },
];

test.describe('Products API', () => {
    for (const sortCase of sortCases) {
        test(`sort products by ${sortCase.order} prices`, async ({ request }) => {
            const response = await request.get(`${process.env.API_URL}/products?sort=price,${sortCase.order}`);
            expect(response.ok()).toBe(true);

            const body: ProductsResponse = await response.json();
            const products = body.data;

            expect(products.length).toBeGreaterThan(0);

            const prices = products.map(p => p.price);
            const expected = [...prices].sort(sortCase.compare);

            expect(prices).toEqual(expected);
        });
    }
});

test.describe('Products API', () => {
    test('returns products with positive prices', async ({ request }) => {
        const response = await request.get(`${process.env.API_URL}/products`);
        expect(response.ok()).toBe(true);

        const body: ProductsResponse = await response.json();
        const products = body.data;

        expect(products.length).toBeGreaterThan(0);
        expect(products.every(p => p.price > 0)).toBe(true);
    });
});