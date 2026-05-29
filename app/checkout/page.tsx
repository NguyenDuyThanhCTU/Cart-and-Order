import { CheckoutForm } from "@/components/checkout/checkout-form";
import { CheckoutOrderSummary } from "@/components/checkout/checkout-order-summary";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
          Checkout
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
          Hoan tat dat hang
        </h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <CheckoutForm />
        <CheckoutOrderSummary />
      </div>
    </div>
  );
}
