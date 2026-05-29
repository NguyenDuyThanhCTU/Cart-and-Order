import { ProductListing } from "@/components/products/product-listing";
import { productCategories, publishedProducts } from "@/config/demo-products";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
          San pham
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
          Danh sach san pham demo
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Du lieu san pham la local demo. Khi test that, thay catalogItemId bang ID CatalogItem thuoc Tenant tuong ung.
        </p>
      </div>
      <ProductListing products={publishedProducts} categories={productCategories} />
    </div>
  );
}
