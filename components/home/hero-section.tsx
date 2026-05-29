import Link from "next/link";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="bg-[linear-gradient(135deg,#f8fafc_0%,#eefdf5_45%,#f7f7f2_100%)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Public storefront demo
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-650 sm:text-lg">
            Website demo dat hang chuyen nghiep de test module CART_CHECKOUT cho he thong SaaS multi-tenant.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Xem san pham
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/cart"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <ShoppingCart className="h-4 w-4" />
              Kiem tra gio hang
            </Link>
          </div>
        </div>
        <div className="grid content-end gap-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              {siteConfig.benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="rounded-md bg-slate-50 p-4">
                    <Icon className="h-5 w-5 text-emerald-700" />
                    <p className="mt-3 text-sm font-semibold text-slate-950">
                      {benefit.title}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-md bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Checkout payload</p>
              <p className="mt-2 font-mono text-sm">
                items: catalogItemId + quantity
              </p>
              <p className="mt-3 text-xs leading-5 text-slate-400">
                Frontend khong gui gia, salePrice hay lineTotal. Server API tu tinh gia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
