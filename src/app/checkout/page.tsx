import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderSummary from "@/components/checkout/OrderSummary";
import { getSession } from "@/lib/session";
import { getAreaBySlug, getVoucherById } from "@/services/catalog";

export const metadata: Metadata = { title: "Checkout" };

type Params = { area?: string | string[]; voucher?: string | string[] };
const pick = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

async function CheckoutContent({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const areaSlug = pick(sp.area);
  const voucherId = pick(sp.voucher);

  const area = areaSlug ? await getAreaBySlug(areaSlug) : null;
  const voucher = voucherId ? await getVoucherById(voucherId) : null;

  if (!area || !voucher || voucher.areaSlug !== area.slug) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <h2 className="text-xl font-bold text-foreground">Pesanan tidak ditemukan</h2>
        <p className="mt-2 text-sm text-muted">
          Area atau voucher yang dipilih tidak valid. Silakan pilih ulang.
        </p>
        <Link
          href="/vouchers"
          className="mt-6 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Pilih Voucher
        </Link>
      </div>
    );
  }

  const session = await getSession();
  if (!session) {
    const back = `/checkout?area=${area.slug}&voucher=${voucher.id}`;
    redirect(`/login?next=${encodeURIComponent(back)}`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <CheckoutForm
          voucherId={voucher.id}
          defaultName={session.user.name}
          defaultEmail={session.user.email}
        />
      </div>
      <div className="lg:col-span-2">
        <OrderSummary area={area} voucher={voucher} />
      </div>
    </div>
  );
}

function CheckoutSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="h-96 animate-pulse rounded-xl bg-surface-alt lg:col-span-3" />
      <div className="h-72 animate-pulse rounded-xl bg-surface-alt lg:col-span-2" />
    </div>
  );
}

export default function CheckoutPage({ searchParams }: { searchParams: Promise<Params> }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <Link
        href="/vouchers"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">Checkout</h1>

      <div className="mt-8">
        <Suspense fallback={<CheckoutSkeleton />}>
          <CheckoutContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}