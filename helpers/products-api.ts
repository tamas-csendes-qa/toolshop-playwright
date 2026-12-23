import { APIRequestContext, expect } from '@playwright/test';
import { Product, ProductsResponse } from '../types/product';

export async function getProducts(request: APIRequestContext, path: string): Promise<Product[]> {
  const response = await request.get(`${process.env.API_URL}${path}`);
  expect(response.ok()).toBe(true);

  const body: ProductsResponse = await response.json();
  const products = body.data;

  expect(products.length).toBeGreaterThan(0);
  return products;
}
