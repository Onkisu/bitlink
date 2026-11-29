import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Upload } from "lucide-react";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Kelola Voucher",
  robots: { index: false },
};

type Stat = { AVAILABLE: number; RESERVED: number; SOLD: number };

async function Content() {
  await requireAdmin("/admin/vouchers");

  const [vouchers, counts] = await Promise.all([
    prisma.voucher.findMany({
      orderBy: [{ area: { name: "asc" } }, { price: "asc" }],
      select: { id: true, name: true, price: true, area: { select: { name: true } } },
    }),
    prisma.voucherCode.groupBy({
      by: ["voucherId", "status"],
      _count: { _all: true },
    }),
  ]);

  const stats = new Map<string, Stat>();
  for (const c of counts) {
    const s = stats.get(c.voucherId) ?? { AVAILABLE: 0, RESERVED: 0, SOLD: 0 };
    s[c.status] += c._count._all;
    stats.set(c.voucherId, s);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Kelola Voucher</h1>
          <p className="mt-1 text-sm text-muted">Stok kode voucher WiFi per area.</p>
        </div>
        <Link
          href="/admin/vouchers/import"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <Upload className="h-4 w-4" /> Import CSV / Excel
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-surface-alt text-xs text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Area</th>
              <th className="px-4 py-3 font-medium">Voucher</th>
              <th className="px-4 py-3 font-medium">Harga</th>
              <th className="px-4 py-3 text-right font-medium">Tersedia</th>
              <th className="px-4 py-3 text-right font-medium">Ditahan</th>
              <th className="px-4 py-3 text-right font-medium">Terjual</th>
              <th className="px-4 py-3 text-right font-medium">Total</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-foreground">
            {vouchers.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-muted">Belum ada voucher.</td>
              </tr>
            )}
            {vouchers.map((v) => {
              const s = stats.get(v.id) ?? { AVAILABLE: 0, RESERVED: 0, SOLD: 0 };
              const total = s.AVAILABLE + s.RESERVED + s.SOLD;
              return (
                <tr key={v.id}>
                  <td className="px-4 py-3">{v.area.name}</td>
                  <td className="px-4 py-3 font-medium">{v.name}</td>
                  <td className="px-4 py-3">{formatRupiah(v.price)}</td>
                  <td className={`px-4 py-3 text-right font-semibold ${s.AVAILABLE === 0 ? "text-red-500" : ""}`}>
                    {s.AVAILABLE}
                  </td>
                  <td className="px-4 py-3 text-right">{s.RESERVED}</td>
                  <td className="px-4 py-3 text-right">{s.SOLD}</td>
                  <td className="px-4 py-3 text-right">{total}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/vouchers/${v.id}`} className="font-medium text-brand hover:underline">
                      Lihat kode
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function AdminVouchersPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-surface-alt" />}>
        <Content />
      </Suspense>
    </section>
  );
}