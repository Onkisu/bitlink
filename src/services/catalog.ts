import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { Area, Voucher } from "@/types/catalog";

const areaSelect = { slug: true, name: true, city: true, description: true } as const;

const voucherSelect = {
  id: true,
  name: true,
  price: true,
  quota: true,
  startHour: true,
  durationHours: true,
  isPopular: true,
  area: { select: { slug: true } },
} as const;

type VoucherRow = {
  id: string;
  name: string;
  price: number;
  quota: string;
  startHour: number;
  durationHours: number;
  isPopular: boolean;
  area: { slug: string };
};

const toVoucher = (v: VoucherRow): Voucher => ({
  id: v.id,
  areaSlug: v.area.slug,
  name: v.name,
  price: v.price,
  quota: v.quota,
  startHour: v.startHour,
  durationHours: v.durationHours,
  popular: v.isPopular,
});

export async function getAreas(): Promise<Area[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return prisma.area.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    select: areaSelect,
  });
}

export async function getAreaBySlug(slug: string): Promise<Area | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  return prisma.area.findFirst({
    where: { slug, isActive: true },
    select: areaSelect,
  });
}

export async function getVouchersByArea(slug: string): Promise<Voucher[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  const rows = await prisma.voucher.findMany({
    where: { isActive: true, area: { slug, isActive: true } },
    orderBy: { price: "asc" },
    select: voucherSelect,
  });
  return rows.map(toVoucher);
}

export async function getVoucherById(id: string): Promise<Voucher | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  const row = await prisma.voucher.findFirst({
    where: { id, isActive: true, area: { isActive: true } },
    select: voucherSelect,
  });
  return row ? toVoucher(row) : null;
}