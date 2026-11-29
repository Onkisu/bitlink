import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import VoucherCard from "@/components/VoucherCard";
import { getAreaBySlug, getAreas, getVouchersByArea } from "@/services/catalog";

type Props = { params: Promise<{ area: string }> };

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area } = await params;
  const data = await getAreaBySlug(area);
  return { title: data ? `Voucher ${data.name}` : "Area tidak ditemukan" };
}

export default async function AreaVouchersPage({ params }: Props) {
  const { area: slug } = await params;
  const area = await getAreaBySlug(slug);
  if (!area) notFound();

  const list = await getVouchersByArea(slug);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Link
        href="/vouchers"
        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" /> Ganti area
      </Link>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <MapPin className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">{area.name}</h1>
          <p className="text-sm text-muted">{area.city}</p>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-bold text-foreground">Pilih Voucher</h2>
      {list.length === 0 ? (
        <p className="mt-4 text-muted">Belum ada voucher untuk area ini.</p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => (
            <VoucherCard key={v.id} voucher={v} />
          ))}
        </div>
      )}
    </section>
  );
}