import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
import {
  getProductBySlug,
  getRelatedProducts,
  publishedProducts,
} from "@/config/demo-products";

export function generateStaticParams() {
  return publishedProducts.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ProductDetail
        product={product}
        relatedProducts={getRelatedProducts(product.slug, product.category)}
      />
    </div>
  );
}
