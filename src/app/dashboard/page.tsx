import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatRupiah } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

const statusUI: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Menunggu pembayaran", className: "bg-amber-500/15 text-amber-600" },
  PAID: { label: "Lunas", className: "bg-green-500/15 text-green-600" },
  EXPIRED: { label: "Kedaluwarsa", className: "bg-surface-alt text-muted" },
  CANCELLED: { label: "Dibatalkan", className: "bg-surface-alt text-muted" },
};

async function DashboardContent() {
  const session = await getSession();
  if (!session) redirect("/login");

  const { user } = session;
  const isAdmin = (user as { role?: string }).role === "admin";

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    select: {
      id: true,
      amount: true,
      status: true,
      createdAt: true,
      expiresAt: true,
      voucher: { select: { name: true, area: { select: { name: true } } } },
      code: { select: { code: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-sm text-muted">Halo,</p>
        <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
        <p className="mt-1 text-sm text-muted">{user.email}</p>
        {isAdmin && (
          <Link
            href="/admin/vouchers"
            className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Kelola Voucher
          </Link>
        )}
      </div>

      <div className="rounded-xl border border-line bg-surface p-6">
        <h2 className="font-semibold text-foreground">Pesanan Saya</h2>

        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Belum ada pesanan.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {orders.map((o) => {
              const expired = o.status === "PENDING" && o.expiresAt < new Date();
              const ui = statusUI[expired ? "EXPIRED" : o.status];
              return (
                <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 py-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {o.voucher.area.name} - {o.voucher.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{formatDateTime(o.createdAt)}</p>
                    {o.status === "PAID" && o.code && (
                      <p className="mt-2 rounded-md bg-surface-alt px-2 py-1 font-mono text-sm text-foreground">
                        Kode: {o.code.code}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{formatRupiah(o.amount)}</p>
                    <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${ui.className}`}>
                      {ui.label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-surface-alt" />}>
        <DashboardContent />
      </Suspense>
    </section>
  );
}