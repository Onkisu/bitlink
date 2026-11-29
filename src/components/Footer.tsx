import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone, Wifi } from "lucide-react";
import { siteConfig } from "@/lib/site";
import Image from "next/image";

const info = [{ label: "Kontak", href: "/contact" }, ...siteConfig.legal];

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();
  return (
    <footer className="border-t border-line bg-surface-alt">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-brand">
           <Image src="/Main.png" alt={siteConfig.name} width={120} height={32} className="h-8 w-auto" />
                     <span className="text-xl font-bold text-brand">{siteConfig.name}</span>
          </div>
          <p className="mt-3 text-sm text-muted">{siteConfig.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Menu</h3>
          <ul className="mt-3 space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Informasi</h3>
          <ul className="mt-3 space-y-2">
            {info.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Kontak</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" /> {siteConfig.email}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" /> {siteConfig.phone}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {siteConfig.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-4 text-center text-xs text-muted">
        © {year} {siteConfig.legalName}. All rights reserved.
      </div>
    </footer>
  );
}