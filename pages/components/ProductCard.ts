import { Locator } from '@playwright/test';

export class ProductCard {
  private readonly root: Locator;

  constructor(root: Locator) {
    this.root = root;
  }

  name() {
    return this.root.getByTestId('product-name');
  }

  price() {
    return this.root.getByTestId('product-price');
  }

  image() {
    return this.root.getByRole('img');
  }

  outOfStockLabel() {
    return this.root.getByTestId('out-of-stock');
  }
}
