"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatCurrencyVnd } from "@/lib/format-currency";

type CheckoutSuccessCardProps = {
  orderCode?: string;
  grandTotal?: number;
};

export function CheckoutSuccessCard({
  orderCode,
  grandTotal,
}: CheckoutSuccessCardProps) {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-emerald-200 bg-white p-6 text-center shadow-sm">
      <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
      <h1 className="mt-5 text-3xl font-bold text-slate-950">
        Dat hang thanh cong
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Cua hang se lien he xac nhan don hang trong thoi gian som nhat.
      </p>
      {orderCode || grandTotal ? (
        <div className="mt-6 rounded-lg bg-slate-50 p-4 text-left text-sm">
          {orderCode ? (
            <div className="flex justify-between gap-4">
              <span className="text-slate-600">Ma don hang</span>
              <span className="font-semibold text-slate-950">{orderCode}</span>
            </div>
          ) : null}
          {typeof grandTotal === "number" ? (
            <div className="mt-3 flex justify-between gap-4">
              <span className="text-slate-600">Tong tien API</span>
              <span className="font-semibold text-slate-950">
                {formatCurrencyVnd(grandTotal)}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Tiep tuc mua hang
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          Ve trang chu
        </Link>
      </div>
    </div>
  );
}
