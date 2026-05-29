"use client";

import { useMemo, useState } from "react";
import type { DemoProduct } from "@/types/product";
import { ProductFilters } from "./product-filters";
import { ProductGrid } from "./product-grid";

type ProductListingProps = {
  products: DemoProduct[];
  categories: string[];
};

function getProductPrice(product: DemoProduct) {
  return product.salePrice ?? product.price;
}

export function ProductListing({ products, categories }: ProductListingProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const nextProducts = products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.title.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    return nextProducts.sort((a, b) => {
      if (sort === "price-asc") return getProductPrice(a) - getProductPrice(b);
      if (sort === "price-desc") return getProductPrice(b) - getProductPrice(a);
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [category, products, search, sort]);

  return (
    <div className="space-y-6">
      <ProductFilters
        categories={categories}
        search={search}
        category={category}
        sort={sort}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
