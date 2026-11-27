"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartItem } from "@/types/cart";
import {
  addCartItem,
  clearCartItems,
  decrementCartItem,
  getCartSnapshot,
  getServerCartSnapshot,
  initializeCart,
  removeCartItem,
  subscribeToCart,
  type CartStorageStatus,
} from "@/lib/cart-store";

type CartContextValue = {
  items: CartItem[];
  totalUnits: number;
  storageStatus: CartStorageStatus;
  addItem: (productId: string) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cartSnapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  useEffect(() => {
    initializeCart();
  }, []);

  const addItem = useCallback((productId: string) => addCartItem(productId), []);
  const incrementItem = useCallback(
    (productId: string) => addCartItem(productId),
    [],
  );
  const decrementItem = useCallback(
    (productId: string) => decrementCartItem(productId),
    [],
  );
  const removeItem = useCallback(
    (productId: string) => removeCartItem(productId),
    [],
  );
  const clearCart = useCallback(() => clearCartItems(), []);

  const contextValue = useMemo(
    () => ({
      ...cartSnapshot,
      totalUnits: cartSnapshot.items.reduce(
        (total, item) => total + item.quantity,
        0,
      ),
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    }),
    [
      cartSnapshot,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    ],
  );

  return (
    <CartContext.Provider value={contextValue}>
      {cartSnapshot.storageError && (
        <p
          className="bg-beige px-6 py-3 text-center text-sm text-chocolate"
          role="alert"
        >
          {cartSnapshot.storageError}
        </p>
      )}
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart debe utilizarse dentro de CartProvider.");
  }

  return cart;
}
