export type ProductStatus = "PUBLISHED" | "DRAFT";

export type DemoProduct = {
  id: string;
  catalogItemId: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  images?: string[];
  price: number;
  salePrice?: number;
  discountPercent?: number;
  status: ProductStatus;
  isFeatured?: boolean;
  shortSpecs?: string[];
};
