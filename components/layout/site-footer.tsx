import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{siteConfig.name}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
            {siteConfig.description}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-950">Lien ket</h3>
          <div className="mt-3 grid gap-2">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-950">Lien he demo</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4" />
              {siteConfig.hotline}
            </p>
            <p className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4" />
              {siteConfig.email}
            </p>
            <p className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4" />
              {siteConfig.address}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
