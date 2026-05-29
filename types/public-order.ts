export type PaymentMethod =
  | "COD"
  | "BANK_TRANSFER"
  | "PAY_LATER"
  | "STORE_PICKUP_PAYMENT";

export type PublicOrderCustomer = {
  name: string;
  phone: string;
  email?: string;
  address: string;
};

export type PublicOrderItem = {
  catalogItemId: string;
  quantity: number;
};

export type PublicOrderPayload = {
  customer: PublicOrderCustomer;
  items: PublicOrderItem[];
  paymentMethod: PaymentMethod;
  note?: string;
};

export type PublicOrderSuccessResponse = {
  success: true;
  message?: string;
  data?: {
    orderCode?: string;
    grandTotal?: number;
  };
};

export type PublicOrderErrorResponse = {
  success?: false;
  message?: string;
  error?: string;
};

export type PublicOrderResponse =
  | PublicOrderSuccessResponse
  | PublicOrderErrorResponse;
