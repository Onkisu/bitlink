import type { Metadata } from "next";
import { Suspense } from "react";
import AuthCard from "@/components/auth/AuthCard";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return (
    <AuthCard title="Buat Akun" subtitle="Daftar gratis, cuma butuh satu menit.">
      <Suspense fallback={null}><RegisterForm /></Suspense>
    </AuthCard>
  );
}