"use client";

import { paymentMethods } from "@/config/payment-methods";
import type { PaymentMethod } from "@/types/public-order";
import { cn } from "@/lib/utils";

type PaymentMethodSelectorProps = {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  error?: string;
};

export function PaymentMethodSelector({
  value,
  onChange,
  error,
}: PaymentMethodSelectorProps) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-950">
        Phuong thuc thanh toan
      </legend>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          const checked = value === method.value;

          return (
            <label
              key={method.value}
              className={cn(
                "cursor-pointer rounded-lg border bg-white p-4 transition",
                checked
                  ? "border-emerald-500 ring-2 ring-emerald-100"
                  : "border-slate-200 hover:border-slate-300",
              )}
            >
              <input
                type="radio"
                className="sr-only"
                name="paymentMethod"
                value={method.value}
                checked={checked}
                onChange={() => onChange(method.value)}
              />
              <span className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-800">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">
                    {method.title}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-slate-600">
                    {method.description}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {value === "BANK_TRANSFER" ? (
        <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
          Cua hang se gui thong tin chuyen khoan sau khi xac nhan don.
        </div>
      ) : null}
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </fieldset>
  );
}
