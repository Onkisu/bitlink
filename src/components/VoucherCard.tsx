import Link from "next/link";
import { Check } from "lucide-react";
import { formatRupiah, voucherSchedule, type Voucher } from "@/lib/data";

export default function VoucherCard({ voucher: v }: { voucher: Voucher }) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border bg-surface p-6 ${
        v.popular ? "border-primary shadow-lg" : "border-line"
      }`}
    >
      {v.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
          Terlaris
        </span>
      )}
      <h3 className="font-semibold text-foreground">{v.name}</h3>
      <p className="mt-3 text-3xl font-bold text-foreground">{formatRupiah(v.price)}</p>
      <ul className="mt-5 flex-1 space-y-2 text-sm text-muted">
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-brand" /> Kuota {v.quota}
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-brand" /> Aktif {v.durationHours} jam
        </li>
        {/* <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-brand" /> Berlaku {voucherSchedule(v)}
        </li> */}
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-brand" /> Kode dikirim instan
        </li>
      </ul>
      <Link
        href={`/checkout?area=${v.areaSlug}&voucher=${v.id}`}
        className="mt-6 block rounded-lg bg-primary py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Beli Sekarang
      </Link>
    </div>
  );
}
