import type { Voucher } from "@/types/catalog";

export const formatRupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const formatDateTime = (d: Date) =>
  new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(d);

const pad = (n: number) => String(n % 24).padStart(2, "0");

export const voucherSchedule = (v: Pick<Voucher, "startHour" | "durationHours">) =>
  `${pad(v.startHour)}.00 - ${pad(v.startHour + v.durationHours)}.00 WIB`;