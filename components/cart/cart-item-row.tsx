"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { formatCurrencyVnd } from "@/lib/format-currency";
import type { CartItem } from "@/types/cart";
import { QuantityStepper } from "./quantity-stepper";

type CartItemRowProps = {
  item: CartItem;
  compact?: boolean;
  onQuantityChange: (value: number) => void;
  onRemove: () => void;
};

export function CartItemRow({
  item,
  compact,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  const unitPrice = item.salePrice ?? item.price ?? 0;

  return (
    <div className="flex gap-4 border-b border-slate-100 py-4 last:border-b-0">
      <Link
        href={`/products/${item.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-slate-100"
      >
        {item.thumbnailUrl ? (
          <Image
            src={item.thumbnailUrl}
            alt={item.title}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : null}
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/products/${item.slug}`}
              className="line-clamp-2 text-sm font-semibold text-slate-950 hover:text-emerald-700"
            >
              {item.title}
            </Link>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatCurrencyVnd(unitPrice)}
            </p>
          </div>
          <button
            type="button"
            className="rounded-md p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            aria-label={`Xoa ${item.title}`}
            onClick={onRemove}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <QuantityStepper value={item.quantity} onChange={onQuantityChange} />
          {!compact ? (
            <span className="text-sm font-semibold text-slate-950">
              {formatCurrencyVnd(unitPrice * item.quantity)}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
