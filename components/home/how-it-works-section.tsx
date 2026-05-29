const steps = [
  "Chon san pham",
  "Them vao gio",
  "Nhap thong tin nhan hang",
  "Cua hang xac nhan don",
];

export function HowItWorksSection() {
  return (
    <section className="bg-slate-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold">Flow test CART_CHECKOUT</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="rounded-lg border border-white/10 bg-white/5 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-emerald-500 text-sm font-bold text-slate-950">
                {index + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Buoc nay giup doi chieu UI storefront voi API order public cua SaaS.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
