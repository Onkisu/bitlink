import type { Metadata } from "next";
import { CreditCard, MapPin, Ticket } from "lucide-react";
import AreaCard from "@/components/AreaCard";
import { getAreas } from "@/services/catalog";

export const metadata: Metadata = {
  title: "Voucher WiFi",
  description: "Pilih area WiFi, lalu beli voucher internet secara online.",
};

const steps = [
  {
    icon: MapPin,
    title: "Pilih Area",
    desc: "Tentukan lokasi WiFi tempat kamu akan menggunakan voucher.",
  },
  {
    icon: CreditCard,
    title: "Pilih Voucher & Bayar",
    desc: "Pilih paket voucher yang tersedia di area itu, lalu bayar online.",
  },
  {
    icon: Ticket,
    title: "Terima Kode",
    desc: "Kode voucher langsung muncul dan siap dipakai login WiFi.",
  },
];

const faqs = [
  {
    q: "Voucher bisa dipakai di area mana saja?",
    a: "Tidak. Voucher hanya berlaku di area yang kamu pilih saat membeli.",
  },
  {
    q: "Berapa lama voucher sampai setelah bayar?",
    a: "Kode voucher ditampilkan segera setelah pembayaran terkonfirmasi.",
  },
  {
    q: "Kalau kode tidak bisa dipakai bagaimana?",
    a: "Hubungi tim support dengan menyertakan kode dan bukti pembayaran, kami bantu cek.",
  },
];

export default async function VouchersPage() {
  const areas = await getAreas();
  return (
    <>
      <section className="bg-gradient-to-b from-hero to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center md:py-20">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Voucher WiFi
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Pertama pilih area WiFi, lalu pilih voucher yang tersedia di sana.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-xl font-bold text-foreground">Pilih Area</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <AreaCard key={a.slug} area={a} />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Area lain akan segera ditambahkan.</p>
      </section>

      <section className="bg-surface-alt">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">Cara Beli</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="rounded-xl border border-line bg-surface p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold text-brand">Langkah {i + 1}</p>
                <h3 className="mt-1 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
          Pertanyaan Umum
        </h2>
        <div className="mt-8 divide-y divide-line rounded-xl border border-line">
          {faqs.map((f) => (
            <details key={f.q} className="p-5">
              <summary className="cursor-pointer list-none font-medium text-foreground marker:hidden">
                {f.q}
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
