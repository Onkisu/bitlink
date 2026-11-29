import { Headset, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Cepat & Stabil",
    desc: "Koneksi andal untuk kerja, streaming, dan operasional bisnis.",
  },
  {
    icon: ShieldCheck,
    title: "Transaksi Aman",
    desc: "Pembayaran online yang aman dengan voucher langsung diterima.",
  },
  {
    icon: Headset,
    title: "Support Responsif",
    desc: "Tim siap bantu kalau ada kendala, kapan pun dibutuhkan.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-xl border border-line p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm text-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

