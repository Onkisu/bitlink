export type ParsedEntry = { row: number; externalId: string | null; code: string };

export type ParseOutput = {
  error?: string;
  entries: ParsedEntry[];
  invalid: { row: number; reason: string }[];
  duplicatesInFile: number;
};

export const MAX_ROWS = 10000;
export const MAX_FIELD_LENGTH = 100;

const clean = (v: unknown) => String(v ?? "").replace(/^\uFEFF/, "").trim();

export function parseVoucherRows(rows: unknown[][]): ParseOutput {
  const base = { entries: [], invalid: [], duplicatesInFile: 0 };

  if (!rows.length) return { ...base, error: "File kosong." };

  const header = rows[0].map((c) => clean(c).toLowerCase());
  const codeIdx = header.indexOf("voucher");
  const idIdx = header.indexOf("id");

  if (codeIdx === -1) {
    return {
      ...base,
      error: 'Kolom "voucher" tidak ditemukan di baris pertama. Header harus: id, voucher.',
    };
  }
  if (rows.length - 1 > MAX_ROWS) {
    return { ...base, error: `Maksimal ${MAX_ROWS} baris per import. Pecah file jadi beberapa bagian.` };
  }

  const entries: ParsedEntry[] = [];
  const invalid: { row: number; reason: string }[] = [];
  const seen = new Set<string>();
  let duplicatesInFile = 0;

  for (let i = 1; i < rows.length; i++) {
    const r = Array.isArray(rows[i]) ? rows[i] : [];
    const code = clean(r[codeIdx]);
    const externalId = idIdx === -1 ? "" : clean(r[idIdx]);
    const rowNo = i + 1; // nomor baris di file (header = baris 1)

    if (!code && !externalId) continue; // baris kosong

    if (!code) {
      invalid.push({ row: rowNo, reason: "Kolom voucher kosong" });
      continue;
    }
    if (code.length > MAX_FIELD_LENGTH || externalId.length > MAX_FIELD_LENGTH) {
      invalid.push({ row: rowNo, reason: `Terlalu panjang (maks ${MAX_FIELD_LENGTH} karakter)` });
      continue;
    }
    if (seen.has(code)) {
      duplicatesInFile++;
      continue;
    }
    seen.add(code);
    entries.push({ row: rowNo, externalId: externalId || null, code });
  }

  return { entries, invalid, duplicatesInFile };
}