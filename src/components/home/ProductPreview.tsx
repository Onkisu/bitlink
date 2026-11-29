import Link from "next/link";
import { ArrowRight, Cable, Network, Router } from "lucide-react";
import { products } from "@/lib/data";

const icons = { router: Router, network: Network, cable: Cable };

export default function ProductPreview() {
  return (
    <section className="bg-surface-alt">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Layanan Kami</h2>
            <p className="mt-2 text-muted">Solusi jaringan sesuai kebutuhan Anda.</p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-brand hover:text-brand sm:flex"
          >
            Lihat semua <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {products.map((p) => {
            const Icon = icons[p.icon];
            return (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="rounded-xl border border-line bg-surface p-6 transition-shadow hover:shadow-md"
              >
                <Icon className="h-8 w-8 text-brand" />
                <h3 className="mt-4 font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

