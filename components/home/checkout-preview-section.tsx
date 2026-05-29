import { CheckCircle2 } from "lucide-react";

const items = [
  "Checkout 2 cot tren desktop, 1 cot tren mobile.",
  "Payload khong co price, salePrice, title, thumbnail hay grandTotal.",
  "Co debug panel de copy payload va curl khi can test API.",
];

export function CheckoutPreviewSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
          Checkout san sang test
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-950">
          Giao dien dat hang gon, ro, dung nghiep vu
        </h2>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <ul className="grid gap-4">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
