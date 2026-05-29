import {
  BadgeCheck,
  Banknote,
  Clock3,
  Headphones,
  PackageCheck,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_STORE_NAME || "Vincon Demo Store",
  description:
    "Website demo dùng để test giỏ hàng và đặt hàng cho hệ thống SaaS multi-tenant.",
  hotline: "0909 123 456",
  email: "support@vincon-demo.local",
  address: "123 Đường Test, Cần Thơ",
  navItems: [
    { label: "Trang chủ", href: "/" },
    { label: "Sản phẩm", href: "/products" },
    { label: "Giỏ hàng", href: "/cart" },
  ],
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Zalo", href: "#" },
  ],
  trustBadges: [
    {
      title: "Đặt hàng nhanh",
      description: "Giỏ hàng nhẹ, rõ ràng, thao tác tốt trên điện thoại.",
      icon: Clock3,
    },
    {
      title: "Xác nhận thủ công",
      description: "Cửa hàng kiểm tra đơn và liên hệ trước khi xử lý.",
      icon: UserRoundCheck,
    },
    {
      title: "COD/chuyển khoản",
      description: "Không tích hợp payment online trong demo này.",
      icon: Banknote,
    },
    {
      title: "Không cần tài khoản",
      description: "Khách nhập thông tin nhận hàng và gửi order trực tiếp.",
      icon: ShieldCheck,
    },
  ],
  checkoutNote:
    "Tổng tiền chính xác sẽ được hệ thống SaaS xác nhận khi đặt hàng.",
  benefits: [
    { title: "API order thật", icon: PackageCheck },
    { title: "Không gửi giá từ frontend", icon: BadgeCheck },
    { title: "Hỗ trợ test CORS và payload", icon: Headphones },
  ],
};
