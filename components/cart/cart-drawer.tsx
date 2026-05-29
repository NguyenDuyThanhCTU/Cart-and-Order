"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatCurrencyVnd } from "@/lib/format-currency";
import { EmptyState } from "@/components/ui/empty-state";
import { CartItemRow } from "./cart-item-row";
import { useCart } from "./use-cart";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    isCartEmpty,
    estimatedGrandTotal,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Dong gio hang"
        className={`absolute inset-0 bg-slate-950/40 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeCart}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Gio hang nhanh"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Gio hang
            </p>
            <h2 className="text-lg font-semibold text-slate-950">
              San pham da chon
            </h2>
          </div>
          <button
            type="button"
            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
            aria-label="Dong gio hang"
            onClick={closeCart}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          {isCartEmpty ? (
            <div className="py-8">
              <EmptyState
                title="Gio hang dang trong"
                description="Hay chon san pham demo de test flow cart checkout."
                actionLabel="Xem san pham"
                actionHref="/products"
              />
            </div>
          ) : (
            items.map((item) => (
              <CartItemRow
                key={item.catalogItemId}
                item={item}
                compact
                onQuantityChange={(value) =>
                  updateQuantity(item.catalogItemId, value)
                }
                onRemove={() => removeItem(item.catalogItemId)}
              />
            ))
          )}
        </div>
        {!isCartEmpty ? (
          <div className="border-t border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Tong tham khao</span>
              <span className="text-lg font-bold text-slate-950">
                {formatCurrencyVnd(estimatedGrandTotal)}
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {siteConfig.checkoutNote}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Xem gio hang
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Dat hang
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
