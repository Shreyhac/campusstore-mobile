import type { Product } from '@/types/product';

// A11: one row in the cart.
// product.quantity is the pack size (e.g. "500 ml"). count is how many the student picked.
export type CartItem = {
  product: Product;
  count: number;
};
