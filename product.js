// product.js
// Exports Product class and helpers

export class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
    this.createdAt = new Date();
  }

  // price + 16% VAT
  withTax() {
    return this.price * 1.16;
  }

  formattedPrice() {
    return `K${this.price.toFixed(2)}`;
  }

  formattedTaxPrice() {
    return `K${this.withTax().toFixed(2)}`;
  }
}

// Helper to compute total with tax for cart items
export function calculateTotalWithTax(items) {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return total * 1.16;
}