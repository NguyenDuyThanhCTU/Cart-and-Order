import { siteConfig } from "@/config/site";

export function TrustBadgesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.trustBadges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div key={badge.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="h-6 w-6 text-emerald-700" />
              <h3 className="mt-4 font-semibold text-slate-950">{badge.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {badge.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
