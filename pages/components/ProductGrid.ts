import { Page } from '@playwright/test';
import { ProductCard } from './ProductCard';

export class ProductGrid {
  constructor(private readonly page: Page) {}

  productCard(name: string) {
    return new ProductCard(
      this.page.getByTestId(/^product-[0-9A-Z]+$/).filter({
        has: this.page.getByRole('heading', {
          name,
          exact: true,
        }),
      }),
    );
  }
}
