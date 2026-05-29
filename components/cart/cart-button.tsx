"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "./use-cart";

export function CartButton() {
  const { totalQuantity, toggleCart } = useCart();

  return (
    <button
      type="button"
      onClick={toggleCart}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
      aria-label={`Mo gio hang, ${totalQuantity} san pham`}
    >
      <ShoppingCart className="h-5 w-5" />
      {totalQuantity > 0 ? (
        <span className="absolute -right-2 -top-2 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-xs font-bold text-white">
          {totalQuantity}
        </span>
      ) : null}
    </button>
  );
}
