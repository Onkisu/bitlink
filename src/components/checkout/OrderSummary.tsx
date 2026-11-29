import { MapPin } from "lucide-react";
import { formatRupiah, voucherSchedule, type Area, type Voucher } from "@/lib/data";

export default function OrderSummary({ area, voucher }: { area: Area; voucher: Voucher }) {
  return (
    <aside className="rounded-xl border border-line bg-surface p-6">
      <h2 className="font-semibold text-foreground">Ringkasan Pesanan</h2>

      <div className="mt-4 flex items-start gap-3 rounded-lg bg-surface-alt p-3">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <div>
          <p className="text-sm font-medium text-foreground">{area.name}</p>
          <p className="text-xs text-muted">{area.city}</p>
        </div>
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Voucher</dt>
          <dd className="font-medium text-foreground">{voucher.name}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Kuota</dt>
          <dd className="font-medium text-foreground">{voucher.quota}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Masa aktif</dt>
          <dd className="font-medium text-foreground">{voucher.durationHours} jam</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Berlaku</dt>
          <dd className="font-medium text-foreground">{voucherSchedule(voucher)}</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <span className="font-medium text-foreground">Total</span>
        <span className="text-xl font-bold text-foreground">{formatRupiah(voucher.price)}</span>
      </div>
    </aside>
  );
}
