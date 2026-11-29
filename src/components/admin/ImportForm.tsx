"use client";

import { useState } from "react";
import Link from "next/link";
import Papa from "papaparse";
import { CheckCircle2, Download, Upload } from "lucide-react";
import { importVoucherCodes } from "@/app/admin/vouchers/actions";
import { parseVoucherRows, type ParseOutput } from "@/lib/voucher-import";

type Option = { id: string; label: string };
type Result = Awaited<ReturnType<typeof importVoucherCodes>>;

const MAX_FILE_BYTES = 5 * 1024 * 1024;

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

function readCsv(file: File): Promise<string[][]> {
  return new Promise((resolve, reject) => {
    Papa.parse<string[]>(file, {
      skipEmptyLines: "greedy",
      complete: (r) => resolve(r.data),
      error: (e: Error) => reject(e),
    });
  });
}

async function readXlsx(file: File): Promise<unknown[][]> {
  const { default: readXlsxFile } = await import("read-excel-file");
  return (await readXlsxFile(file)) as unknown[][];
}

export default function ImportForm({ options }: { options: Option[] }) {
  const [voucherId, setVoucherId] = useState(options[0]?.id ?? "");
  const [fileName, setFileName] = useState("");
  const [rows, setRows] = useState<unknown[][]>([]);
  const [parsed, setParsed] = useState<ParseOutput | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [inputKey, setInputKey] = useState(0);

  const reset = () => {
    setFileName("");
    setRows([]);
    setParsed(null);
    setError("");
    setResult(null);
    setInputKey((k) => k + 1);
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResult(null);
    setError("");
    setParsed(null);
    setRows([]);
    if (!file) return;

    setFileName(file.name);
    if (file.size > MAX_FILE_BYTES) {
      setError("Ukuran file maksimal 5 MB.");
      return;
    }

    const name = file.name.toLowerCase();
    try {
      let data: unknown[][];
      if (name.endsWith(".csv")) data = await readCsv(file);
      else if (name.endsWith(".xlsx")) data = await readXlsx(file);
      else {
        setError("Format file harus .csv atau .xlsx. Untuk .xls, simpan ulang sebagai .xlsx.");
        return;
      }
      setRows(data);
      setParsed(parseVoucherRows(data));
    } catch {
      setError("File tidak bisa dibaca. Pastikan formatnya benar.");
    }
  };

  const canImport = !!voucherId && !!parsed && !parsed.error && parsed.entries.length > 0 && !loading;

  const handleImport = async () => {
    if (!canImport) return;
    setLoading(true);
    setError("");
    try {
      const res = await importVoucherCodes({
        voucherId,
        rows: rows.map((r) => (Array.isArray(r) ? r.map((c) => (c == null ? "" : String(c))) : [])),
      });
      if (!res.ok) setError(res.error);
      else setResult(res);
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
          <div>
            <h2 className="font-semibold text-foreground">Import selesai</h2>
            <p className="text-sm text-muted">{result.inserted} voucher baru disimpan sebagai Tersedia.</p>
          </div>
        </div>

        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Sudah ada di database (dilewati)</dt>
            <dd className="font-medium text-foreground">{result.alreadyInDb}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Duplikat dalam file (dilewati)</dt>
            <dd className="font-medium text-foreground">{result.duplicatesInFile}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Baris tidak valid</dt>
            <dd className="font-medium text-foreground">{result.invalidCount}</dd>
          </div>
        </dl>

        {result.invalid.length > 0 && (
          <ul className="mt-4 space-y-1 rounded-lg bg-surface-alt p-3 text-xs text-muted">
            {result.invalid.map((x) => (
              <li key={x.row}>Baris {x.row}: {x.reason}</li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/admin/vouchers/${voucherId}`}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Lihat daftar kode
          </Link>
          <button
            onClick={reset}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-foreground hover:bg-surface-alt"
          >
            Import lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="space-y-5">
        <div>
          <label htmlFor="voucher" className="text-sm font-medium text-foreground">
            Voucher tujuan
          </label>
          <select
            id="voucher"
            value={voucherId}
            onChange={(e) => setVoucherId(e.target.value)}
            className={fieldClass}
          >
            {options.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-muted">Semua kode di file akan masuk ke voucher ini.</p>
        </div>

        <div>
          <label htmlFor="file" className="text-sm font-medium text-foreground">
            File (.csv atau .xlsx)
          </label>
          <input
            key={inputKey}
            id="file"
            type="file"
            accept=".csv,.xlsx"
            onChange={handleFile}
            className="mt-1.5 block w-full text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
          />
          <p className="mt-1.5 text-xs text-muted">
            Baris pertama harus header: <span className="font-mono">id</span>,{" "}
            <span className="font-mono">voucher</span>. Maksimal 10.000 baris per file.{" "}
            <a href="/voucher-template.csv" download className="inline-flex items-center gap-1 font-medium text-brand hover:underline">
              <Download className="h-3 w-3" /> Unduh template
            </a>
          </p>
          <p className="mt-1 text-xs text-muted">
            Di Excel, format kolom voucher sebagai Text supaya angka 0 di depan kode tidak hilang.
          </p>
        </div>
      </div>

      {error && <p className="mt-5 text-sm text-red-500">{error}</p>}

      {parsed?.error && <p className="mt-5 text-sm text-red-500">{parsed.error}</p>}

      {parsed && !parsed.error && (
        <div className="mt-6 rounded-lg border border-line bg-surface-alt p-4">
          <p className="text-sm font-medium text-foreground">Preview: {fileName}</p>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-center text-sm">
            <div>
              <dd className="text-xl font-bold text-foreground">{parsed.entries.length}</dd>
              <dt className="text-xs text-muted">Siap diimport</dt>
            </div>
            <div>
              <dd className="text-xl font-bold text-foreground">{parsed.duplicatesInFile}</dd>
              <dt className="text-xs text-muted">Duplikat di file</dt>
            </div>
            <div>
              <dd className="text-xl font-bold text-foreground">{parsed.invalid.length}</dd>
              <dt className="text-xs text-muted">Tidak valid</dt>
            </div>
          </dl>

          {parsed.entries.length > 0 && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-muted">
                  <tr>
                    <th className="py-1 pr-4 font-medium">Baris</th>
                    <th className="py-1 pr-4 font-medium">ID</th>
                    <th className="py-1 font-medium">Voucher</th>
                  </tr>
                </thead>
                <tbody className="text-foreground">
                  {parsed.entries.slice(0, 5).map((e) => (
                    <tr key={e.row}>
                      <td className="py-1 pr-4">{e.row}</td>
                      <td className="py-1 pr-4">{e.externalId ?? "-"}</td>
                      <td className="py-1 font-mono">{e.code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {parsed.entries.length > 5 && (
                <p className="mt-2 text-xs text-muted">...dan {parsed.entries.length - 5} lainnya.</p>
              )}
            </div>
          )}

          {parsed.invalid.length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-red-500">
              {parsed.invalid.slice(0, 5).map((x) => (
                <li key={x.row}>Baris {x.row}: {x.reason}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button
        onClick={handleImport}
        disabled={!canImport}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Upload className="h-4 w-4" />
        {loading ? "Mengimport..." : parsed && !parsed.error ? `Import ${parsed.entries.length} voucher` : "Import"}
      </button>
    </div>
  );
}