import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedProducts } from "@/config/demo-products";
import { ProductGrid } from "@/components/products/product-grid";

export function FeaturedProductsSection() {
  const products = publishedProducts.filter((product) => product.isFeatured).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
            Noi bat
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-950">
            San pham demo
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden items-center gap-2 text-sm font-semibold text-slate-800 hover:text-emerald-700 sm:inline-flex"
        >
          Xem tat ca
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
