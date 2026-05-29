"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Zap } from "lucide-react";
import { useState } from "react";
import { QuantityStepper } from "@/components/cart/quantity-stepper";
import { useCart } from "@/components/cart/use-cart";
import { ProductGrid } from "@/components/products/product-grid";
import { formatCurrencyVnd } from "@/lib/format-currency";
import type { DemoProduct } from "@/types/product";

type ProductDetailProps = {
  product: DemoProduct;
  relatedProducts: DemoProduct[];
};

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(
    product.images?.[0] ?? product.thumbnailUrl,
  );
  const displayPrice = product.salePrice ?? product.price;

  function handleBuyNow() {
    addItem(product, quantity);
    router.push("/checkout");
  }

  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
            <Image
              src={activeImage}
              alt={product.title}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {product.images && product.images.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className="relative aspect-square overflow-hidden rounded-md border border-slate-200 bg-slate-100"
                >
                  <Image src={image} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <Link
            href="/products"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            {product.category}
          </Link>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {product.description}
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-3xl font-bold text-slate-950">
              {formatCurrencyVnd(displayPrice)}
            </span>
            {product.salePrice ? (
              <span className="text-base text-slate-400 line-through">
                {formatCurrencyVnd(product.price)}
              </span>
            ) : null}
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Gia chi de hien thi UI. Khi dat hang, server SaaS tu tinh gia tu CatalogItem.
          </p>
          {product.shortSpecs ? (
            <ul className="mt-6 grid gap-2 text-sm text-slate-700">
              {product.shortSpecs.map((spec) => (
                <li key={spec} className="rounded-md bg-slate-50 px-3 py-2">
                  {spec}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <button
              type="button"
              onClick={() => addItem(product, quantity)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <ShoppingCart className="h-4 w-4" />
              Them vao gio
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <Zap className="h-4 w-4" />
              Mua ngay
            </button>
          </div>
        </div>
      </section>
      {relatedProducts.length > 0 ? (
        <section>
          <h2 className="mb-5 text-2xl font-bold text-slate-950">
            San pham lien quan
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      ) : null}
    </div>
  );
}
