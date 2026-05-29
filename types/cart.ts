import type { DemoProduct } from "./product";

export type CartItem = {
  catalogItemId: string;
  title: string;
  slug: string;
  thumbnailUrl?: string;
  price?: number;
  salePrice?: number;
  discountPercent?: number;
  quantity: number;
};

export type AddCartItemInput = Pick<
  DemoProduct,
  | "catalogItemId"
  | "title"
  | "slug"
  | "thumbnailUrl"
  | "price"
  | "salePrice"
  | "discountPercent"
>;
