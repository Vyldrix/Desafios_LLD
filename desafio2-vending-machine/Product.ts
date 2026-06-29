export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number
  ) {}
}

export class Inventory {
  private products: Map<string, { product: Product; quantity: number }> = new Map();

  addProduct(product: Product, quantity: number) {
    this.products.set(product.id, { product, quantity });
  }

  getProduct(id: string): Product | null {
    const item = this.products.get(id);
    return item ? item.product : null;
  }

  hasProduct(id: string): boolean {
    const item = this.products.get(id);
    return !!item && item.quantity > 0;
  }

  deductProduct(id: string) {
    const item = this.products.get(id);
    if (item && item.quantity > 0) {
      item.quantity--;
    } else {
      throw new Error("Product out of stock!");
    }
  }

  getAvailableProducts() {
    return Array.from(this.products.values())
      .filter(item => item.quantity > 0)
      .map(item => item.product);
  }
}
