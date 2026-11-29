import { siteConfig } from "@/lib/site";

export type LegalSection = {
  title: string;
  body?: string[]; // paragraf sebelum daftar
  list?: string[]; // poin-poin
  after?: string[]; // paragraf setelah daftar
};

// Ubah tanggal ini setiap kali isi halaman legal diperbarui.
export const LEGAL_UPDATED = "28 November 2026";

export function contactSection(title = "Kontak", about = "ketentuan ini"): LegalSection {
  return {
    title,
    body: [`Pertanyaan tentang ${about} dapat disampaikan kepada ${siteConfig.legalName} melalui:`],
    list: [
      `Email: ${siteConfig.email}`,
      `WhatsApp: ${siteConfig.phone}`,
      `Jam layanan: ${siteConfig.supportHours}`,
      `Alamat: ${siteConfig.address}`,
    ],
  };
}