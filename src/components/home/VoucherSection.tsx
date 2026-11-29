import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AreaCard from "@/components/AreaCard";
import { getAreas } from "@/services/catalog";

export default async function VoucherSection() {
  const areas = await getAreas();
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Voucher WiFi</h2>
        <p className="mt-2 text-muted">Pilih area, beli voucher online, kode langsung dikirim.</p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => (
          <AreaCard key={a.slug} area={a} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/vouchers"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand"
        >
          Lihat cara beli <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
