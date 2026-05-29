"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart } from "@/components/cart/use-cart";
import { CheckoutDebugPanel } from "@/components/checkout/checkout-debug-panel";
import { PaymentMethodSelector } from "@/components/checkout/payment-method-selector";
import { LoadingButton } from "@/components/ui/loading-button";
import { StatusMessage } from "@/components/ui/status-message";
import {
  hasValidationErrors,
  validateCheckoutPayload,
  type CheckoutValidationErrors,
} from "@/lib/checkout-validation";
import {
  ORDER_SUCCESS_STORAGE_KEY,
  writeJsonToSessionStorage,
} from "@/lib/storage";
import { submitPublicOrder } from "@/lib/submit-public-order";
import type { PaymentMethod, PublicOrderPayload } from "@/types/public-order";

type CheckoutFormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  paymentMethod: PaymentMethod;
};

const initialState: CheckoutFormState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  note: "",
  paymentMethod: "COD",
};

export function CheckoutForm() {
  const router = useRouter();
  const { items, isCartEmpty, clearCart } = useCart();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<unknown>(null);

  const payload = useMemo<PublicOrderPayload>(
    () => ({
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        address: form.address.trim(),
      },
      items: items.map((item) => ({
        catalogItemId: item.catalogItemId,
        quantity: item.quantity,
      })),
      paymentMethod: form.paymentMethod,
      note: form.note.trim() || undefined,
    }),
    [form, items],
  );

  function updateField<T extends keyof CheckoutFormState>(
    field: T,
    value: CheckoutFormState[T],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validateCheckoutPayload(payload);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) return;

    setIsSubmitting(true);

    try {
      const response = await submitPublicOrder(payload);
      setLastResponse(response);
      writeJsonToSessionStorage(ORDER_SUCCESS_STORAGE_KEY, response.data ?? {});
      clearCart();
      toast.success(response.message || "Dat hang thanh cong.");
      router.push("/checkout/success");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Khong the gui don hang. Vui long thu lai.";
      setSubmitError(message);
      setLastResponse({ success: false, message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      {isCartEmpty ? (
        <StatusMessage type="error">
          Gio hang dang trong. Vui long them san pham truoc khi dat hang.
        </StatusMessage>
      ) : null}
      {submitError ? <StatusMessage type="error">{submitError}</StatusMessage> : null}
      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-slate-950">Thong tin dat hang</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Nhap thong tin nhan hang. Storefront chi gui thong tin khach hang,
          catalogItemId va quantity len API SaaS.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field
            label="Ho ten"
            value={form.name}
            error={errors.name}
            required
            autoComplete="name"
            onChange={(value) => updateField("name", value)}
          />
          <Field
            label="So dien thoai"
            value={form.phone}
            error={errors.phone}
            required
            autoComplete="tel"
            onChange={(value) => updateField("phone", value)}
          />
          <Field
            label="Email"
            value={form.email}
            error={errors.email}
            type="email"
            autoComplete="email"
            onChange={(value) => updateField("email", value)}
          />
          <Field
            label="Dia chi nhan hang"
            value={form.address}
            error={errors.address}
            required
            autoComplete="street-address"
            onChange={(value) => updateField("address", value)}
          />
        </div>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-slate-950">Ghi chu</span>
          <textarea
            value={form.note}
            onChange={(event) => updateField("note", event.target.value)}
            rows={4}
            className="mt-2 w-full rounded-md border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            placeholder="Vi du: Giao gio hanh chinh"
          />
        </label>
        <div className="mt-6">
          <PaymentMethodSelector
            value={form.paymentMethod}
            error={errors.paymentMethod}
            onChange={(value) => updateField("paymentMethod", value)}
          />
        </div>
        {errors.items ? (
          <p className="mt-4 text-sm text-red-600">{errors.items}</p>
        ) : null}
        <div className="mt-6" aria-live="polite">
          <LoadingButton
            type="submit"
            loading={isSubmitting}
            disabled={isCartEmpty}
            className="w-full sm:w-auto"
          >
            Gui don hang
          </LoadingButton>
        </div>
      </form>
      <CheckoutDebugPanel payload={payload} lastResponse={lastResponse} />
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
};

function Field({
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
}: FieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-950">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </span>
      <input
        value={value}
        type={type}
        required={required}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      />
      {error ? <span className="mt-1 block text-sm text-red-600">{error}</span> : null}
    </label>
  );
}
