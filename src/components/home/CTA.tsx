import Link from "next/link";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="rounded-2xl bg-blue-600 px-6 py-12 text-center text-white">
        <h2 className="text-2xl font-bold md:text-3xl">Butuh solusi jaringan untuk bisnis Anda?</h2>
        <p className="mx-auto mt-3 max-w-xl text-blue-100">
          Konsultasi gratis dengan tim kami untuk menentukan kebutuhan terbaik.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
        >
          Hubungi Kami
        </Link>
      </div>
    </section>
  );
}
