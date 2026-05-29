"use client";

import Link from "next/link";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { CartSummary } from "@/components/cart/cart-summary";
import { useCart } from "@/components/cart/use-cart";
import { EmptyState } from "@/components/ui/empty-state";

export default function CartPage() {
  const {
    items,
    isCartEmpty,
    estimatedSubtotal,
    estimatedDiscountTotal,
    estimatedGrandTotal,
    updateQuantity,
    removeItem,
  } = useCart();

  if (isCartEmpty) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState
          title="Gio hang cua ban dang trong"
          description="Hay them san pham demo de test flow dat hang public."
          actionLabel="Quay lai san pham"
          actionHref="/products"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-950">Gio hang cua ban</h1>
          <p className="mt-2 text-sm text-slate-600">
            Cap nhat so luong truoc khi chuyen sang checkout.
          </p>
        </div>
        <Link
          href="/products"
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          Tiep tuc mua hang
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          {items.map((item) => (
            <CartItemRow
              key={item.catalogItemId}
              item={item}
              onQuantityChange={(value) => updateQuantity(item.catalogItemId, value)}
              onRemove={() => removeItem(item.catalogItemId)}
            />
          ))}
        </section>
        <CartSummary
          subtotal={estimatedSubtotal}
          discountTotal={estimatedDiscountTotal}
          grandTotal={estimatedGrandTotal}
        />
      </div>
    </div>
  );
}
