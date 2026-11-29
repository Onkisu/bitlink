import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatRupiah } from "@/lib/format";

export const metadata: Metadata = {
  title: "Daftar Kode Voucher",
  robots: { index: false },
};

type Status = "AVAILABLE" | "RESERVED" | "SOLD";
type Props = {
  params: Promise<{ voucherId: string }>;
  searchParams: Promise<{ status?: string | string[]; page?: string | string[] }>;
};

const PAGE_SIZE = 50;
const STATUSES: Status[] = ["AVAILABLE", "RESERVED", "SOLD"];
const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

const statusUI: Record<Status, { label: string; className: string }> = {
  AVAILABLE: { label: "Tersedia", className: "bg-green-500/15 text-green-600" },
  RESERVED: { label: "Ditahan", className: "bg-amber-500/15 text-amber-600" },
  SOLD: { label: "Terjual", className: "bg-surface-alt text-muted" },
};

async function Content({ params, searchParams }: Props) {
  const { voucherId } = await params;
  await requireAdmin(`/admin/vouchers/${voucherId}`);

  const sp = await searchParams;
  const rawStatus = first(sp.status) ?? "";
  const status = STATUSES.includes(rawStatus as Status) ? (rawStatus as Status) : undefined;
  const page = Math.max(1, parseInt(first(sp.page) ?? "1", 10) || 1);

  const voucher = await prisma.voucher.findUnique({
    where: { id: voucherId },
    select: { name: true, price: true, area: { select: { name: true } } },
  });
  if (!voucher) notFound();

  const where = { voucherId, ...(status ? { status } : {}) };
  const [total, items] = await Promise.all([
    prisma.voucherCode.count({ where }),
    prisma.voucherCode.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: { id: true, externalId: true, code: true, status: true, createdAt: true, soldAt: true },
    }),
  ]);

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (s?: string, p = 1) => {
    const q = new URLSearchParams();
    if (s) q.set("status", s);
    if (p > 1) q.set("page", String(p));
    const qs = q.toString();
    return `/admin/vouchers/${voucherId}${qs ? `?${qs}` : ""}`;
  };

  const tabs: { label: string; value?: Status }[] = [
    { label: "Semua" },
    { label: "Tersedia", value: "AVAILABLE" },
    { label: "Ditahan", value: "RESERVED" },
    { label: "Terjual", value: "SOLD" },
  ];

  return (
    <>
      <Link
        href="/admin/vouchers"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">
        {voucher.area.name} - {voucher.name}
      </h1>
      <p className="mt-1 text-sm text-muted">
        {formatRupiah(voucher.price)} · {total} kode{status ? ` (${statusUI[status].label})` : ""}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = t.value === status;
          return (
            <Link
              key={t.label}
              href={href(t.value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active ? "bg-primary text-white" : "border border-line text-muted hover:bg-surface-alt"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-surface-alt text-xs text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Voucher</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Waktu input</th>
              <th className="px-4 py-3 font-medium">Terjual pada</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-foreground">
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-muted">Belum ada kode.</td>
              </tr>
            )}
            {items.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3">{c.externalId ?? "-"}</td>
                <td className="px-4 py-3 font-mono">{c.code}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusUI[c.status].className}`}>
                    {statusUI[c.status].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{formatDateTime(c.createdAt)}</td>
                <td className="px-4 py-3 text-muted">{c.soldAt ? formatDateTime(c.soldAt) : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="mt-6 flex items-center justify-between text-sm">
          {page > 1 ? (
            <Link href={href(status, page - 1)} className="font-medium text-brand hover:underline">
              Sebelumnya
            </Link>
          ) : <span />}
          <span className="text-muted">Halaman {page} dari {pages}</span>
          {page < pages ? (
            <Link href={href(status, page + 1)} className="font-medium text-brand hover:underline">
              Berikutnya
            </Link>
          ) : <span />}
        </div>
      )}
    </>
  );
}

export default function VoucherCodesPage(props: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-surface-alt" />}>
        <Content {...props} />
      </Suspense>
    </section>
  );
}