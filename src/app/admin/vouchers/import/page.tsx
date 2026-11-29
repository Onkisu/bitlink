import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import ImportForm from "@/components/admin/ImportForm";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Import Voucher",
  robots: { index: false },
};

async function Content() {
  await requireAdmin("/admin/vouchers/import");

  const vouchers = await prisma.voucher.findMany({
    orderBy: [{ area: { name: "asc" } }, { price: "asc" }],
    select: { id: true, name: true, price: true, area: { select: { name: true } } },
  });

  const options = vouchers.map((v) => ({
    id: v.id,
    label: `${v.area.name} - ${v.name} (${formatRupiah(v.price)})`,
  }));

  if (options.length === 0) {
    return <p className="text-muted">Belum ada voucher. Buat voucher dulu sebelum import kode.</p>;
  }

  return <ImportForm options={options} />;
}

export default function ImportPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <Link
        href="/admin/vouchers"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">Import Kode Voucher</h1>
      <p className="mt-1 mb-8 text-sm text-muted">
        Upload file berisi kode voucher. Setiap kode disimpan dengan waktu input dan status Tersedia.
      </p>
      <Suspense fallback={<div className="h-80 animate-pulse rounded-xl bg-surface-alt" />}>
        <Content />
      </Suspense>
    </section>
  );
}