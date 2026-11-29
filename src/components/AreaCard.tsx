import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Area } from "@/lib/data";

export default function AreaCard({ area }: { area: Area }) {
  return (
    <Link
      href={`/vouchers/${area.slug}`}
      className="group flex flex-col rounded-xl border border-line bg-surface p-6 transition-shadow hover:shadow-md"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
        <MapPin className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-semibold text-foreground">{area.name}</h3>
      <p className="text-sm text-muted">{area.city}</p>
      <p className="mt-3 flex-1 text-sm text-muted">{area.description}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
        Pilih area <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
