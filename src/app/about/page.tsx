import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cable, Network, Router, Wifi } from "lucide-react";
import { products } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali ${siteConfig.name}: penyedia layanan jaringan dan internet.`,
};

const icons = { router: Router, network: Network, cable: Cable };

export default function AboutPage() {
  const info: { label: string; value: string }[] = [
    { label: "Nama perusahaan", value: siteConfig.legalName },
    { label: "Alamat", value: siteConfig.address },
    { label: "Email", value: siteConfig.email },
    { label: "Telepon / WhatsApp", value: siteConfig.phone },
    ...(siteConfig.nib ? [{ label: "NIB", value: siteConfig.nib }] : []),
  ];

  return (
    <>
      <section className="bg-gradient-to-b from-hero to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center md:py-20">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Tentang {siteConfig.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            {siteConfig.legalName} adalah penyedia layanan jaringan dan internet yang berbasis di{" "}
            {siteConfig.address}. Kami membantu bisnis, sekolah, dan rumah mendapatkan koneksi yang
            andal, mulai dari instalasi jaringan, penyediaan perangkat, sampai akses WiFi berbasis
            voucher.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Yang Kami Kerjakan</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => {
            const Icon = icons[p.icon];
            return (
              <div key={p.slug} className="rounded-xl border border-line bg-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </div>
            );
          })}

          <Link
            href="/vouchers"
            className="group rounded-xl border border-primary bg-surface p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Wifi className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Voucher WiFi</h3>
            <p className="mt-2 text-sm text-muted">
              Beli voucher internet untuk area tertentu secara online, kode langsung diterima.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
              Lihat voucher
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Informasi Perusahaan</h2>
          <dl className="mt-8 divide-y divide-line rounded-xl border border-line bg-surface">
            {info.map((row) => (
              <div key={row.label} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6">
                <dt className="text-sm text-muted sm:w-48 sm:shrink-0">{row.label}</dt>
                <dd className="text-sm font-medium text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-white">
          <h2 className="text-2xl font-bold md:text-3xl">Ada pertanyaan atau butuh penawaran?</h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-100">
            Hubungi tim kami, kami bantu cari solusi jaringan yang pas.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  );
}