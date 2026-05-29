"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CART_STORAGE_KEY, readJsonFromStorage, writeJsonToStorage } from "@/lib/storage";
import type { AddCartItemInput, CartItem } from "@/types/cart";
import { CartContext } from "./use-cart";

function getUnitPrice(item: Pick<CartItem, "price" | "salePrice">) {
  return item.salePrice ?? item.price ?? 0;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = readJsonFromStorage<CartItem[]>(CART_STORAGE_KEY);
    if (Array.isArray(stored)) {
      setItems(
        stored.filter(
          (item) =>
            item &&
            typeof item.catalogItemId === "string" &&
            Number.isFinite(item.quantity) &&
            item.quantity > 0,
        ),
      );
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) writeJsonToStorage(CART_STORAGE_KEY, items);
  }, [isHydrated, items]);

  const addItem = useCallback((product: AddCartItemInput, quantity = 1) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));

    setItems((current) => {
      const existing = current.find(
        (item) => item.catalogItemId === product.catalogItemId,
      );

      if (existing) {
        return current.map((item) =>
          item.catalogItemId === product.catalogItemId
            ? { ...item, quantity: item.quantity + safeQuantity }
            : item,
        );
      }

      return [
        ...current,
        {
          catalogItemId: product.catalogItemId,
          title: product.title,
          slug: product.slug,
          thumbnailUrl: product.thumbnailUrl,
          price: product.price,
          salePrice: product.salePrice,
          discountPercent: product.discountPercent,
          quantity: safeQuantity,
        },
      ];
    });

    toast.success("Da them san pham vao gio hang.");
  }, []);

  const removeItem = useCallback((catalogItemId: string) => {
    setItems((current) =>
      current.filter((item) => item.catalogItemId !== catalogItemId),
    );
  }, []);

  const updateQuantity = useCallback(
    (catalogItemId: string, quantity: number) => {
      const safeQuantity = Math.floor(quantity);

      setItems((current) => {
        if (safeQuantity <= 0) {
          return current.filter((item) => item.catalogItemId !== catalogItemId);
        }

        return current.map((item) =>
          item.catalogItemId === catalogItemId
            ? { ...item, quantity: safeQuantity }
            : item,
        );
      });
    },
    [],
  );

  const increaseQuantity = useCallback(
    (catalogItemId: string) => {
      setItems((current) =>
        current.map((item) =>
          item.catalogItemId === catalogItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    },
    [],
  );

  const decreaseQuantity = useCallback(
    (catalogItemId: string) => {
      setItems((current) =>
        current.flatMap((item) => {
          if (item.catalogItemId !== catalogItemId) return [item];
          const nextQuantity = item.quantity - 1;
          return nextQuantity > 0 ? [{ ...item, quantity: nextQuantity }] : [];
        }),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((value) => !value), []);

  const computed = useMemo(() => {
    const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
    const estimatedSubtotal = items.reduce(
      (total, item) => total + (item.price ?? getUnitPrice(item)) * item.quantity,
      0,
    );
    const estimatedGrandTotal = items.reduce(
      (total, item) => total + getUnitPrice(item) * item.quantity,
      0,
    );

    return {
      totalQuantity,
      estimatedSubtotal,
      estimatedDiscountTotal: Math.max(0, estimatedSubtotal - estimatedGrandTotal),
      estimatedGrandTotal,
      isCartEmpty: items.length === 0,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      ...computed,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      updateQuantity,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    }),
    [
      addItem,
      clearCart,
      closeCart,
      computed,
      decreaseQuantity,
      increaseQuantity,
      isOpen,
      items,
      openCart,
      removeItem,
      toggleCart,
      updateQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
