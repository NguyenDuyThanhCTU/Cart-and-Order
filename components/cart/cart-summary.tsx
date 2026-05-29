import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatCurrencyVnd } from "@/lib/format-currency";

type CartSummaryProps = {
  subtotal: number;
  discountTotal: number;
  grandTotal: number;
  checkoutHref?: string;
  disabled?: boolean;
};

export function CartSummary({
  subtotal,
  discountTotal,
  grandTotal,
  checkoutHref = "/checkout",
  disabled,
}: CartSummaryProps) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-950">Tom tat don hang</h2>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-slate-600">Tam tinh</span>
          <span className="font-medium text-slate-950">
            {formatCurrencyVnd(subtotal)}
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-slate-600">Giam gia tham khao</span>
          <span className="font-medium text-emerald-700">
            -{formatCurrencyVnd(discountTotal)}
          </span>
        </div>
        <div className="border-t border-slate-200 pt-3">
          <div className="flex justify-between gap-4 text-base">
            <span className="font-semibold text-slate-950">Tong tham khao</span>
            <span className="font-bold text-slate-950">
              {formatCurrencyVnd(grandTotal)}
            </span>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            {siteConfig.checkoutNote}
          </p>
        </div>
      </div>
      <Link
        href={disabled ? "#" : checkoutHref}
        aria-disabled={disabled}
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        Tien hanh dat hang
      </Link>
    </aside>
  );
}
