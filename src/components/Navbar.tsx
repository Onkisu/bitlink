"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Wifi, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";
import AuthButtons from "@/components/AuthButtons";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-brand">
          <Image src="/Main.png" alt={siteConfig.name} width={120} height={32} className="h-8 w-auto" />
          <span className="text-xl font-bold text-brand">{siteConfig.name}</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-6 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-brand ${
                isActive(item.href) ? "text-brand" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <AuthButtons variant="desktop" />
          <ThemeToggle />
          <Link
            href="/vouchers"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Beli Voucher
          </Link>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-muted hover:bg-surface-alt"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-brand-soft text-brand"
                    : "text-muted hover:bg-surface-alt"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <AuthButtons variant="mobile" onNavigate={() => setOpen(false)} />
            <Link
              href="/vouchers"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-primary px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Beli Voucher
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}