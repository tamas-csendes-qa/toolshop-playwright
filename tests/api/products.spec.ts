import { test, expect } from '@playwright/test';
import { ProductsResponse } from '../../types/product';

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