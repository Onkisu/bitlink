import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";
import { LEGAL_UPDATED, contactSection, type LegalSection } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Refund",
  description: `Kebijakan pengembalian dana untuk pembelian voucher WiFi di ${siteConfig.name}.`,
};

// Sesuaikan dengan kebijakan operasional PT kamu.
const CLAIM_WINDOW = "1 x 24 jam";
const REVIEW_TIME = "3 hari kerja";

const sections: LegalSection[] = [
  {
    title: "Prinsip Umum",
    body: [
      `Voucher ${siteConfig.name} adalah produk digital. Kode dikirim segera setelah pembayaran terkonfirmasi, sehingga pembelian yang berhasil dan kodenya sudah kamu terima pada dasarnya tidak dapat dibatalkan atau dikembalikan dananya, kecuali dalam kondisi yang dijelaskan di bawah ini.`,
    ],
  },
  {
    title: "Kondisi yang Dapat Diproses",
    body: [
      "Kamu dapat mengajukan penyelesaian (kode pengganti, perpanjangan masa berlaku, atau pengembalian dana, sesuai hasil pemeriksaan kami) apabila:",
    ],
    list: [
      "Pembayaran sudah terpotong, tetapi kode voucher tidak muncul atau tidak kamu terima.",
      "Kamu membayar dua kali atau lebih untuk satu pesanan yang sama.",
      "Kode voucher tidak dapat dipakai karena kesalahan di sisi kami, misalnya kode tidak valid atau sudah terpakai sebelum kamu membelinya.",
      "Layanan WiFi di area yang kamu pilih tidak dapat digunakan sama sekali selama masa berlaku voucher karena gangguan dari sisi kami.",
    ],
  },
  {
    title: "Kondisi yang Tidak Dapat Direfund",
    list: [
      "Kode sudah berhasil diaktifkan atau dipakai.",
      "Kamu salah memilih area atau jenis voucher. Mohon periksa ringkasan pesanan sebelum membayar.",
      "Voucher tidak dipakai hingga masa berlakunya berakhir.",
      "Kendala yang berasal dari perangkat atau pengaturan di sisi kamu.",
      "Kode dipakai orang lain karena kamu membagikannya atau kurang menjaga kerahasiaannya.",
      "Kode dinonaktifkan akibat pelanggaran Syarat & Ketentuan.",
    ],
  },
  {
    title: "Cara Mengajukan",
    body: [
      `Hubungi kami melalui WhatsApp atau email paling lambat ${CLAIM_WINDOW} setelah pembayaran. Sertakan informasi berikut agar pemeriksaan lebih cepat:`,
    ],
    list: [
      "Nomor pesanan (tampil di halaman Dashboard kamu).",
      "Nama dan nomor WhatsApp yang dipakai saat checkout.",
      "Bukti pembayaran (tangkapan layar atau struk dari e-wallet atau m-banking).",
      "Penjelasan singkat masalah, dan tangkapan layar pesan error jika ada.",
    ],
    after: ["Kontak kami ada di bagian paling bawah halaman ini."],
  },
  {
    title: "Proses dan Waktu",
    body: [
      `Kami memeriksa pengajuan kamu dalam ${REVIEW_TIME} sejak data lengkap kami terima. Jika disetujui, dana dikembalikan sebesar nominal yang kamu bayarkan melalui metode pembayaran yang sama atau cara lain yang kita sepakati. Lama dana masuk bergantung pada penyedia pembayaran atau bank kamu.`,
    ],
  },
  {
    title: "Pembayaran Setelah Pesanan Kedaluwarsa",
    body: [
      "Pesanan yang tidak dibayar sebelum batas waktu akan kedaluwarsa otomatis tanpa tagihan. Jika pembayaran kamu ternyata masuk setelah pesanan kedaluwarsa, hubungi kami dengan bukti pembayaran. Kami akan menerbitkan kode voucher atau mengembalikan dana kamu.",
    ],
  },
  {
    title: "Hak Konsumen",
    body: [
      "Kebijakan ini tidak mengurangi hak kamu sebagai konsumen berdasarkan peraturan perundang-undangan yang berlaku.",
    ],
  },
  contactSection("Kontak", "kebijakan refund ini"),
];

export default function RefundPage() {
  return (
    <LegalDocument
      title="Kebijakan Refund"
      intro={`Halaman ini menjelaskan kapan dan bagaimana kamu bisa mengajukan penyelesaian atau pengembalian dana untuk voucher yang dibeli di ${siteConfig.name}.`}
      updated={LEGAL_UPDATED}
      sections={sections}
    />
  );
}