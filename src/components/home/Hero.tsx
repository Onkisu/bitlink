import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-hero to-background">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
        <span className="inline-block rounded-full bg-brand-soft px-4 py-1 text-xs font-semibold text-brand">
          Internet cepat, stabil, terjangkau
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
          Solusi Jaringan & Internet untuk{" "}
          <span className="text-brand">Bisnis Anda</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          Dari instalasi jaringan sampai voucher internet online. Semua
          kebutuhan konektivitas dalam satu tempat.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/vouchers"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Beli Voucher <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/vouchers"
            className="rounded-lg border border-line bg-surface px-6 py-3 font-semibold text-muted transition-colors hover:bg-surface-alt"
          >
            Lihat Layanan
          </Link>
        </div>
      </div>
    </section>
  );
}

