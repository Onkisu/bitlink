import type { Metadata } from "next";
import { Suspense } from "react";
import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <AuthCard title="Masuk" subtitle="Masuk untuk beli voucher dan lihat riwayat pesanan.">
      <Suspense fallback={null}><LoginForm /></Suspense>
    </AuthCard>
  );
}