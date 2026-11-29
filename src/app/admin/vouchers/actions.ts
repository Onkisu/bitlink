"use server";

import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { MAX_ROWS, parseVoucherRows } from "@/lib/voucher-import";

type ImportResult =
  | {
      ok: true;
      inserted: number;
      alreadyInDb: number;
      duplicatesInFile: number;
      invalidCount: number;
      invalid: { row: number; reason: string }[];
    }
  | { ok: false; error: string };

const CHUNK = 1000;

export async function importVoucherCodes(input: {
  voucherId: string;
  rows: unknown[][];
}): Promise<ImportResult> {
  const admin = await getAdminSession();
  if (!admin) return { ok: false, error: "Kamu tidak punya akses." };

  const voucherId = String(input?.voucherId ?? "");
  if (!Array.isArray(input?.rows) || input.rows.length === 0) {
    return { ok: false, error: "Data kosong." };
  }
  if (input.rows.length > MAX_ROWS + 1) {
    return { ok: false, error: `Maksimal ${MAX_ROWS} baris per import.` };
  }

  const voucher = await prisma.voucher.findUnique({
    where: { id: voucherId },
    select: { id: true },
  });
  if (!voucher) return { ok: false, error: "Voucher tidak ditemukan." };

  // Validasi ulang di server, jangan percaya hasil parse dari browser.
  const rows = input.rows.map((r) =>
    Array.isArray(r)
      ? r.map((c) => (typeof c === "string" || typeof c === "number" ? c : ""))
      : []
  );
  const parsed = parseVoucherRows(rows);
  if (parsed.error) return { ok: false, error: parsed.error };
  if (parsed.entries.length === 0) {
    return { ok: false, error: "Tidak ada baris valid untuk diimport." };
  }

  let inserted = 0;
  for (let i = 0; i < parsed.entries.length; i += CHUNK) {
    const chunk = parsed.entries.slice(i, i + CHUNK);
    const res = await prisma.voucherCode.createMany({
      data: chunk.map((e) => ({
        voucherId,
        code: e.code,
        externalId: e.externalId,
      })),
      skipDuplicates: true,
    });
    inserted += res.count;
  }

  revalidatePath("/admin/vouchers");

  return {
    ok: true,
    inserted,
    alreadyInDb: parsed.entries.length - inserted,
    duplicatesInFile: parsed.duplicatesInFile,
    invalidCount: parsed.invalid.length,
    invalid: parsed.invalid.slice(0, 20),
  };
}