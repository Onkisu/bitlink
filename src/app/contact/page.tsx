import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description: `Hubungi ${siteConfig.name} lewat WhatsApp atau email.`,
};

export default function ContactPage() {
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Halo ${siteConfig.name}, saya butuh bantuan.`
  )}`;

  const channels = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: siteConfig.phone,
      href: waLink,
      cta: "Chat sekarang",
      external: true,
    },
    {
      icon: Mail,
      title: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      cta: "Kirim email",
      external: false,
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-b from-hero to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center md:py-20">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">Hubungi Kami</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Ada pertanyaan, kendala voucher, atau butuh solusi jaringan? Tim kami siap membantu.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          {channels.map(({ icon: Icon, title, value, href, cta, external }) => (
            <div key={title} className="rounded-xl border border-line bg-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-sm text-muted">{value}</p>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                {cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="flex gap-4 rounded-xl border border-line bg-surface p-6">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <h2 className="font-semibold text-foreground">Jam Layanan</h2>
              <p className="mt-1 text-sm text-muted">{siteConfig.supportHours}</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-line bg-surface p-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <h2 className="font-semibold text-foreground">Alamat</h2>
              <p className="mt-1 text-sm text-muted">{siteConfig.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-surface-alt p-6">
          <h2 className="font-semibold text-foreground">Kendala dengan voucher?</h2>
          <p className="mt-2 text-sm text-muted">
            Siapkan nomor pesanan (ada di Dashboard), bukti pembayaran, dan tangkapan layar masalahnya
            supaya kami bisa memeriksa lebih cepat. Ketentuan lengkapnya ada di{" "}
            <Link href="/refund" className="font-medium text-brand hover:underline">
              Kebijakan Refund
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}