import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getSession } from "@/lib/session";

// Untuk server action: null kalau bukan admin.
export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  if ((session.user as { role?: string }).role !== "admin") return null;
  return session;
}

// Untuk halaman: belum login -> /login, bukan admin -> 404.
export async function requireAdmin(nextPath = "/admin/vouchers") {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  if ((session.user as { role?: string }).role !== "admin") notFound();
  return session;
}