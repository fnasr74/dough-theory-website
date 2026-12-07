"use client";

import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { countItems, subtotalOf, type CartLine } from "@/lib/cart";
import {
  addToCart,
  clearCart,
  decrementLine,
  getServerSnapshot,
  getSnapshot,
  incrementLine,
  removeFromCart,
  setLineQuantity,
  subscribe,
} from "@/lib/cart-store";

type CartContextValue = {
  lines: CartLine[];
  /** Total number of donuts in the box, not the number of lines. */
  count: number;
  subtotal: number;
  addItem: (slug: string, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  increment: (slug: string) => void;
  decrement: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: countItems(lines),
      subtotal: subtotalOf(lines),
      addItem: addToCart,
      removeItem: removeFromCart,
      setQuantity: setLineQuantity,
      increment: incrementLine,
      decrement: decrementLine,
      clear: clearCart,
    }),
    [lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
