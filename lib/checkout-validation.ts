import type { PublicOrderPayload } from "@/types/public-order";

export type CheckoutValidationErrors = Partial<{
  name: string;
  phone: string;
  email: string;
  address: string;
  items: string;
  paymentMethod: string;
}>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckoutPayload(
  payload: PublicOrderPayload,
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!payload.customer.name.trim()) errors.name = "Vui long nhap ho ten.";
  if (!payload.customer.phone.trim())
    errors.phone = "Vui long nhap so dien thoai.";
  if (!payload.customer.address.trim())
    errors.address = "Vui long nhap dia chi nhan hang.";
  if (
    payload.customer.email &&
    !emailRegex.test(payload.customer.email.trim())
  ) {
    errors.email = "Email khong dung dinh dang.";
  }
  if (!payload.paymentMethod)
    errors.paymentMethod = "Vui long chon phuong thuc thanh toan.";
  if (
    payload.items.length === 0 ||
    payload.items.some((item) => item.quantity <= 0)
  ) {
    errors.items = "Gio hang dang trong hoac so luong khong hop le.";
  }

  return errors;
}

export function hasValidationErrors(errors: CheckoutValidationErrors) {
  return Object.keys(errors).length > 0;
}
