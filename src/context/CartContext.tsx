import { createContext, useContext, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

// A11: everything a screen can read from the cart or do with it.
type CartContextValue = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getProductCount: (productId: string) => number;
};

// null means "no provider above this component". useCart turns that into a clear error.
const CartContext = createContext<CartContextValue | null>(null);

// A11: holds the one and only cart. It wraps the root Stack, so changing screens does not reset it.
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    // The function form always gets the newest cart, so quick repeated taps are all counted.
    setCartItems((currentItems) => {
      // Products are matched by id, never by name: two products can share a name.
      const existingItem = currentItems.find((item) => item.product.id === product.id);

      if (!existingItem) {
        return [...currentItems, { product, count: 1 }];
      }

      // map makes a new array, and { } makes a new row. The old cart is not changed.
      // A15: the row takes the product from this tap, so a changed price is picked up.
      return currentItems.map((item) =>
        item.product.id === product.id ? { product, count: item.count + 1 } : item
      );
    });
  };

  // A12: one less of this product. At zero the row is removed, not kept as an invisible row.
  const decrementQuantity = (productId: string) => {
    setCartItems((currentItems) =>
      currentItems
        // An unknown id matches no row, so nothing changes.
        .map((item) => (item.product.id === productId ? { ...item, count: item.count - 1 } : item))
        .filter((item) => item.count > 0)
    );
  };

  // A14: removes the whole row, whatever its count is.
  const removeFromCart = (productId: string) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.product.id !== productId));
  };

  // A14: the cart screen asks for confirmation before calling this.
  const clearCart = () => setCartItems([]);

  const getProductCount = (productId: string) =>
    cartItems.find((item) => item.product.id === productId)?.count ?? 0;

  // A13: totals are worked out from cartItems each time, never stored in their own state.
  // Two notebooks are one row but two items.
  const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.product.price * item.count, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        totalAmount,
        addToCart,
        decrementQuantity,
        removeFromCart,
        clearCart,
        getProductCount,
      }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return cart;
}
