import { headers } from "next/headers";
import { connection } from "next/server";
import { auth } from "@/lib/auth";

// Pakai ini di halaman (server component), bukan auth.api.getSession langsung.
// connection() menandai bahwa render ini terjadi saat request, supaya
// new Date() di dalam Better Auth tidak dianggap error oleh Cache Components.
export async function getSession() {
  await connection();
  return auth.api.getSession({ headers: await headers() });
}