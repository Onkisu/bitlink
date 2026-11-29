"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "@/components/auth/GoogleButton";
import { inputClass } from "@/components/auth/styles";
import { safeNext } from "@/lib/safe-redirect";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const nextParam = sp.get("next");
  const next = safeNext(nextParam);
  const qs = nextParam ? `?next=${encodeURIComponent(next)}` : "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 3) return setError("Nama minimal 3 karakter.");
    if (!EMAIL_RE.test(email.trim())) return setError("Format email tidak valid.");
    if (password.length < 8) return setError("Password minimal 8 karakter.");
    if (password !== confirm) return setError("Konfirmasi password tidak sama.");

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      setError(error.message || "Pendaftaran gagal. Coba lagi.");
      return;
    }
    router.push(next);
    router.refresh();
  };

  return (
    <div>
      <GoogleButton label="Daftar dengan Google" callbackURL={next} />

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> atau <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">Nama lengkap</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu" autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com" autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium text-foreground">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 8 karakter" autoComplete="new-password" className={inputClass} />
        </div>
        <div>
          <label htmlFor="confirm" className="text-sm font-medium text-foreground">Ulangi password</label>
          <input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
            placeholder="Ketik ulang password" autoComplete="new-password" className={inputClass} />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60">
          {loading ? "Memproses..." : "Daftar"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Sudah punya akun?{" "}
        <Link href={`/login${qs}`} className="font-semibold text-brand hover:underline">Masuk</Link>
      </p>
    </div>
  );
}