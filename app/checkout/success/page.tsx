"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckoutSuccessCard } from "@/components/checkout/checkout-success-card";
import { ORDER_SUCCESS_STORAGE_KEY, readJsonFromSessionStorage } from "@/lib/storage";

type StoredSuccess = {
  orderCode?: string;
  grandTotal?: number;
};

export default function CheckoutSuccessPage() {
  const [data, setData] = useState<StoredSuccess | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(readJsonFromSessionStorage<StoredSuccess>(ORDER_SUCCESS_STORAGE_KEY));
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (!data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-950">
            Chua co thong tin don hang
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Neu ban vao trang nay truc tiep, he thong khong co ket qua dat hang tam thoi de hien thi.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
          >
            Xem san pham
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <CheckoutSuccessCard
        orderCode={data.orderCode}
        grandTotal={data.grandTotal}
      />
    </div>
  );
}
