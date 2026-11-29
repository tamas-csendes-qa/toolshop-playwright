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

    test('sort products by asc prices', async ({ request }) => {
        const response = await request.get(`${process.env.API_URL}/products?sort=price,asc`);
        expect(response.ok()).toBe(true);

        const body: ProductsResponse = await response.json();
        const products = body.data;

        expect(products.length).toBeGreaterThan(0);

        const prices = products.map(p => p.price);
        const expected = [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(expected);
    });

    test('sort products by desc prices', async ({ request }) => {
        const response = await request.get(`${process.env.API_URL}/products?sort=price,desc`);
        expect(response.ok()).toBe(true);

        const body: ProductsResponse = await response.json();
        const products = body.data;

        expect(products.length).toBeGreaterThan(0);

        const prices = products.map(p => p.price);
        const expected = [...prices].sort((a, b) => b - a);

        expect(prices).toEqual(expected);
    });
});