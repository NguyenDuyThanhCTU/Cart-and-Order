import type { DemoProduct } from "@/types/product";

// Muon test order thanh cong, phai thay catalogItemId bang ID san pham that
// thuoc Tenant tuong ung voi public site key dang cau hinh trong .env.local.
export const demoProducts: DemoProduct[] = [
  {
    id: "demo-1",
    catalogItemId: "replace-with-real-catalog-item-id-1",
    title: "Camera an ninh AI HomeGuard S2",
    slug: "camera-an-ninh-ai-homeguard-s2",
    description:
      "Camera trong nha voi hinh anh sac net, goc rong va tinh nang phat hien chuyen dong.",
    category: "Camera",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&w=1200&q=80",
    ],
    price: 1590000,
    salePrice: 1290000,
    discountPercent: 19,
    status: "PUBLISHED",
    isFeatured: true,
    shortSpecs: ["Full HD 1080p", "Goc rong 120 do", "Canh bao chuyen dong"],
  },
  {
    id: "demo-2",
    catalogItemId: "replace-with-real-catalog-item-id-2",
    title: "Bo dieu khien nha thong minh Hub Mini",
    slug: "bo-dieu-khien-nha-thong-minh-hub-mini",
    description:
      "Trung tam dieu khien thiet bi thong minh, phu hop nha pho va can ho.",
    category: "Smart Home",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1558002038-95a5d0d1e2dd?auto=format&fit=crop&w=1200&q=80",
    ],
    price: 2190000,
    salePrice: 1890000,
    discountPercent: 14,
    status: "PUBLISHED",
    isFeatured: true,
    shortSpecs: ["Ket noi Wi-Fi", "Dieu khien nhieu thiet bi", "Cai dat nhanh"],
  },
  {
    id: "demo-3",
    catalogItemId: "replace-with-real-catalog-item-id-3",
    title: "Den ban lam viec Lumi Desk",
    slug: "den-ban-lam-viec-lumi-desk",
    description:
      "Den LED chong moi mat voi than kim loai toi gian, phu hop goc lam viec hien dai.",
    category: "Noi that",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80",
    ],
    price: 890000,
    salePrice: 690000,
    discountPercent: 22,
    status: "PUBLISHED",
    isFeatured: true,
    shortSpecs: ["3 muc sang", "Anh sang am/trang", "Bao hanh 12 thang"],
  },
  {
    id: "demo-4",
    catalogItemId: "replace-with-real-catalog-item-id-4",
    title: "Ghe ergonomic Flexi Pro",
    slug: "ghe-ergonomic-flexi-pro",
    description:
      "Ghe lam viec cong thai hoc voi tua lung thoang khi va tay nang ha linh hoat.",
    category: "Noi that",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=80",
    price: 3890000,
    salePrice: 3290000,
    discountPercent: 15,
    status: "PUBLISHED",
    isFeatured: true,
    shortSpecs: ["Tua lung mesh", "Nang ha tay ghe", "Chiu tai 120kg"],
  },
  {
    id: "demo-5",
    catalogItemId: "replace-with-real-catalog-item-id-5",
    title: "Combo nong san sach mien Tay",
    slug: "combo-nong-san-sach-mien-tay",
    description:
      "Goi san pham demo linh hoat cho tenant ban nong san, thuc pham hoac qua tang.",
    category: "Nong san",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    price: 450000,
    status: "PUBLISHED",
    shortSpecs: ["Dong goi trong ngay", "Nguon goc ro rang", "Phu hop qua tang"],
  },
  {
    id: "demo-6",
    catalogItemId: "replace-with-real-catalog-item-id-6",
    title: "Bo cam bien cua thong minh",
    slug: "bo-cam-bien-cua-thong-minh",
    description:
      "Cam bien cua cho nha thong minh, dung de demo san pham co gia tri nho trong cart.",
    category: "Smart Home",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    price: 590000,
    salePrice: 490000,
    discountPercent: 17,
    status: "PUBLISHED",
    shortSpecs: ["Canh bao mo cua", "Pin lau", "Lap dat don gian"],
  },
];

export const publishedProducts = demoProducts.filter(
  (product) => product.status === "PUBLISHED",
);

export const productCategories = Array.from(
  new Set(publishedProducts.map((product) => product.category)),
);

export function getProductBySlug(slug: string) {
  return publishedProducts.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, category: string) {
  return publishedProducts
    .filter((product) => product.slug !== slug && product.category === category)
    .slice(0, 3);
}
