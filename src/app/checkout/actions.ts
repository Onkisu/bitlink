"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const PHONE_RE = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ORDER_TTL_MS = 30 * 60 * 1000; // order kedaluwarsa 30 menit
const MAX_PENDING_ORDERS = 5;

type Input = { voucherId: string; name: string; phone: string; email?: string };
type Result = { ok: true; orderId: string } | { ok: false; error: string };

function normalizePhone(raw: string) {
  const p = raw.replace(/[\s-]/g, "");
  if (p.startsWith("+62")) return "0" + p.slice(3);
  if (p.startsWith("62")) return "0" + p.slice(2);
  return p;
}

export async function createOrder(input: Input): Promise<Result> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { ok: false, error: "Silakan login dulu." };

  const name = String(input?.name ?? "").trim();
  const phoneRaw = String(input?.phone ?? "").replace(/[\s-]/g, "");
  const email = String(input?.email ?? "").trim();

  if (name.length < 3 || name.length > 100) return { ok: false, error: "Nama tidak valid." };
  if (!PHONE_RE.test(phoneRaw)) return { ok: false, error: "Nomor WhatsApp tidak valid." };
  if (email && !EMAIL_RE.test(email)) return { ok: false, error: "Format email tidak valid." };

  // Harga selalu dari database, bukan dari browser.
  const voucher = await prisma.voucher.findFirst({
    where: { id: String(input?.voucherId ?? ""), isActive: true, area: { isActive: true } },
    select: { id: true, price: true },
  });
  if (!voucher) return { ok: false, error: "Voucher tidak ditemukan." };

  const pending = await prisma.order.count({
    where: { userId: session.user.id, status: "PENDING", expiresAt: { gt: new Date() } },
  });
  if (pending >= MAX_PENDING_ORDERS) {
    return { ok: false, error: "Terlalu banyak pesanan yang belum dibayar. Selesaikan atau tunggu kedaluwarsa." };
  }

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      voucherId: voucher.id,
      buyerName: name,
      buyerPhone: normalizePhone(phoneRaw),
      buyerEmail: email || null,
      amount: voucher.price,
      expiresAt: new Date(Date.now() + ORDER_TTL_MS),
    },
    select: { id: true },
  });

  return { ok: true, orderId: order.id };
}