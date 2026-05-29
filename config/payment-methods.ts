import { Banknote, Building2, Clock, HandCoins } from "lucide-react";
import type { PaymentMethod } from "@/types/public-order";

export const paymentMethods: Array<{
  value: PaymentMethod;
  title: string;
  description: string;
  icon: typeof Banknote;
}> = [
  {
    value: "COD",
    title: "Thanh toán khi nhận hàng",
    description: "Cửa hàng giao hàng và thu tiền trực tiếp.",
    icon: Banknote,
  },
  {
    value: "BANK_TRANSFER",
    title: "Chuyển khoản",
    description: "Nhận thông tin chuyển khoản sau khi đơn được xác nhận.",
    icon: Building2,
  },
  {
    value: "PAY_LATER",
    title: "Thanh toán sau",
    description: "Phù hợp đơn doanh nghiệp hoặc đơn cần xác minh.",
    icon: Clock,
  },
  {
    value: "STORE_PICKUP_PAYMENT",
    title: "Thanh toán tại cửa hàng",
    description: "Đến nhận hàng và thanh toán trực tiếp.",
    icon: HandCoins,
  },
];
