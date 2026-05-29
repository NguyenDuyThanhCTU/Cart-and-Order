import type { DemoProduct } from "@/types/product";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: DemoProduct[] }) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="Khong tim thay san pham"
        description="Thu doi tu khoa tim kiem hoac bo loc danh muc."
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
