"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { createOrder } from "@/app/checkout/actions";

type Props = { voucherId: string; defaultName?: string; defaultEmail?: string };
type Errors = { name?: string; phone?: string; email?: string };

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

const PHONE_RE = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CheckoutForm({ voucherId, defaultName = "", defaultEmail = "" }: Props) {
  const [name, setName] = useState(defaultName);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(defaultEmail);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [agreeError, setAgreeError] = useState(false);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    const next: Errors = {};

    if (name.trim().length < 3) next.name = "Nama minimal 3 karakter.";
    if (!PHONE_RE.test(phone.replace(/[\s-]/g, "")))
      next.phone = "Nomor WhatsApp tidak valid. Contoh: 081234567890";
    if (email.trim() && !EMAIL_RE.test(email.trim())) next.email = "Format email tidak valid.";

    setErrors(next);
    setAgreeError(!agree);
    if (Object.keys(next).length > 0 || !agree) return;

    setLoading(true);
    try {
      const res = await createOrder({
        voucherId,
        name,
        phone,
        email: email.trim() || undefined,
      });
      if (!res.ok) {
        setServerError(res.error);
        return;
      }
      setOrderId(res.orderId);
    } catch {
      setServerError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h2 className="mt-4 text-xl font-bold text-foreground">Pesanan dibuat</h2>
        <p className="mt-1 text-xs text-muted">No. pesanan: {orderId}</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Status: menunggu pembayaran. Pembayaran online belum terhubung, jadi belum ada kode
          voucher yang dikirim. Pesanan ini berlaku 30 menit.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Lihat Pesanan Saya
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-xl border border-line bg-surface p-6">
      <h2 className="font-semibold text-foreground">Data Pembeli</h2>

      <div className="mt-5 space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">Nama lengkap</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu" autoComplete="name" className={inputClass} />
          {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-foreground">Nomor WhatsApp</label>
          <input id="phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="081234567890" autoComplete="tel" className={inputClass} />
          <p className="mt-1.5 text-xs text-muted">Kode voucher juga dikirim ke nomor ini.</p>
          {errors.phone && <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email <span className="font-normal text-muted">(opsional)</span>
          </label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com" autoComplete="email" className={inputClass} />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>

        <div>
          <label className="flex items-start gap-2 text-sm text-muted">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-line accent-[var(--primary)]" />
            <span>
              Saya paham voucher hanya berlaku di area yang dipilih dan tidak bisa dipindah ke area lain.
            </span>
          </label>
          {agreeError && <p className="mt-1.5 text-xs text-red-500">Centang dulu untuk melanjutkan.</p>}
        </div>
      </div>

      {serverError && <p className="mt-5 text-sm text-red-500">{serverError}</p>}

      <button type="submit" disabled={loading}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60">
        <Lock className="h-4 w-4" /> {loading ? "Memproses..." : "Lanjut ke Pembayaran"}
      </button>
    </form>
  );
}