"use client";

import { siteConfig } from "@/config/site";
import { formatCurrencyVnd } from "@/lib/format-currency";
import { useCart } from "@/components/cart/use-cart";

export function CheckoutOrderSummary() {
  const { items, totalQuantity, estimatedGrandTotal } = useCart();

  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold text-slate-950">Don hang cua ban</h2>
      <p className="mt-1 text-sm text-slate-500">{totalQuantity} san pham</p>
      <div className="mt-5 space-y-4">
        {items.map((item) => {
          const unitPrice = item.salePrice ?? item.price ?? 0;
          return (
            <div key={item.catalogItemId} className="flex justify-between gap-4 text-sm">
              <div>
                <p className="font-medium text-slate-950">{item.title}</p>
                <p className="mt-1 text-slate-500">SL: {item.quantity}</p>
              </div>
              <span className="font-semibold text-slate-950">
                {formatCurrencyVnd(unitPrice * item.quantity)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-5 border-t border-slate-200 pt-4">
        <div className="flex justify-between gap-4">
          <span className="font-semibold text-slate-950">Tong tham khao</span>
          <span className="font-bold text-slate-950">
            {formatCurrencyVnd(estimatedGrandTotal)}
          </span>
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          {siteConfig.checkoutNote}
        </p>
      </div>
    </aside>
  );
}
