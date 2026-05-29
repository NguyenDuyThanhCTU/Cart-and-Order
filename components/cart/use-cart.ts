"use client";

import { createContext, useContext } from "react";
import type { AddCartItemInput, CartItem } from "@/types/cart";

export type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  totalQuantity: number;
  estimatedSubtotal: number;
  estimatedDiscountTotal: number;
  estimatedGrandTotal: number;
  isCartEmpty: boolean;
  addItem: (product: AddCartItemInput, quantity?: number) => void;
  removeItem: (catalogItemId: string) => void;
  increaseQuantity: (catalogItemId: string) => void;
  decreaseQuantity: (catalogItemId: string) => void;
  updateQuantity: (catalogItemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}
