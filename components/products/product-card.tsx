"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, ShoppingCart } from "lucide-react";
import { formatCurrencyVnd } from "@/lib/format-currency";
import type { DemoProduct } from "@/types/product";
import { useCart } from "@/components/cart/use-cart";

export function ProductCard({ product }: { product: DemoProduct }) {
  const { addItem } = useCart();
  const displayPrice = product.salePrice ?? product.price;

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <Image
          src={product.thumbnailUrl}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.discountPercent ? (
          <span className="absolute left-3 top-3 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white">
            -{product.discountPercent}%
          </span>
        ) : null}
      </Link>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          {product.category}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-11 text-base font-semibold text-slate-950">
          <Link href={`/products/${product.slug}`}>{product.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
          {product.description}
        </p>
        <div className="mt-4 flex min-h-11 items-end gap-2">
          <span className="text-lg font-bold text-slate-950">
            {formatCurrencyVnd(displayPrice)}
          </span>
          {product.salePrice ? (
            <span className="text-sm text-slate-400 line-through">
              {formatCurrencyVnd(product.price)}
            </span>
          ) : null}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            onClick={() => addItem(product)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ShoppingCart className="h-4 w-4" />
            Them vao gio
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-slate-700 transition hover:bg-slate-50"
            aria-label={`Xem chi tiet ${product.title}`}
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
