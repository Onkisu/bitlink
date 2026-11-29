import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";
import { LEGAL_UPDATED, contactSection, type LegalSection } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: `Bagaimana ${siteConfig.name} mengumpulkan, menggunakan, dan melindungi data pribadi kamu.`,
};

const sections: LegalSection[] = [
  {
    title: "Pendahuluan",
    body: [
      `${siteConfig.legalName} ("kami") menghormati privasi kamu. Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan, untuk apa, dan bagaimana kami melindunginya, sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi dan peraturan terkait. Dengan menggunakan layanan kami, kamu menyetujui praktik yang dijelaskan di sini.`,
    ],
  },
  {
    title: "Data yang Kami Kumpulkan",
    list: [
      "Data akun: nama, alamat email, dan kata sandi (disimpan dalam bentuk hash, bukan teks asli). Jika kamu masuk dengan Google, kami menerima nama, email, dan foto profil dari akun Google kamu.",
      "Data pesanan: nama pembeli, nomor WhatsApp, email (opsional), voucher dan area yang dibeli, nominal, status, dan waktu transaksi.",
      "Data pembayaran: pembayaran diproses oleh penyedia pembayaran pihak ketiga. Kami tidak menyimpan data rekening, kartu, atau dompet digital kamu, hanya status dan nomor referensi transaksi.",
      "Data teknis: alamat IP, jenis perangkat dan browser, serta log aktivitas saat kamu masuk dan memakai situs, untuk keamanan dan pemeliharaan sistem.",
    ],
  },
  {
    title: "Cara Kami Menggunakan Data",
    list: [
      "Membuat dan memproses pesanan, serta mengirim kode voucher.",
      "Mengelola akun dan proses masuk (login).",
      "Memberi dukungan pelanggan dan menangani pengajuan refund.",
      "Mencegah penipuan dan penyalahgunaan, serta menjaga keamanan layanan.",
      "Memenuhi kewajiban hukum, pencatatan, dan perpajakan.",
      "Meningkatkan kualitas layanan.",
    ],
    after: ["Kami tidak menjual data pribadi kamu kepada pihak lain."],
  },
  {
    title: "Dasar Pemrosesan",
    body: [
      "Kami memproses data kamu berdasarkan persetujuan kamu, kebutuhan untuk melaksanakan perjanjian pembelian, dan kewajiban hukum yang berlaku.",
    ],
  },
  {
    title: "Berbagi Data dengan Pihak Ketiga",
    body: [
      "Kami hanya membagikan data seperlunya kepada pihak berikut. Masing-masing pihak memiliki kebijakan privasinya sendiri.",
    ],
    list: [
      "Penyedia pembayaran, untuk memproses transaksi QRIS.",
      "Google, jika kamu memilih masuk dengan akun Google.",
      "Penyedia infrastruktur (hosting, basis data, pengiriman pesan atau email) yang membantu kami mengoperasikan layanan.",
      "Pihak berwenang, apabila diwajibkan oleh hukum atau perintah yang sah.",
    ],
  },
  {
    title: "Cookie dan Penyimpanan di Browser",
    body: [
      "Kami menggunakan cookie sesi agar kamu tetap masuk ke akun, dan penyimpanan lokal di browser untuk mengingat pilihan tema (terang atau gelap). Saat ini kami tidak memakai cookie iklan. Kamu dapat menghapus cookie lewat pengaturan browser, tetapi fitur masuk ke akun mungkin tidak berfungsi.",
    ],
  },
  {
    title: "Penyimpanan dan Keamanan",
    body: [
      "Data disimpan selama akun kamu aktif atau selama dibutuhkan untuk tujuan di atas, termasuk memenuhi kewajiban pencatatan transaksi. Kami menerapkan langkah keamanan yang wajar, seperti koneksi terenkripsi (HTTPS), penyimpanan kata sandi dalam bentuk hash, dan pembatasan akses. Meski begitu, tidak ada sistem yang sepenuhnya bebas risiko, jadi jaga kerahasiaan kata sandi dan kode voucher kamu.",
    ],
  },
  {
    title: "Hak Kamu",
    body: ["Sesuai Undang-Undang Pelindungan Data Pribadi, kamu berhak untuk:"],
    list: [
      "Mengakses dan mendapatkan salinan data pribadi kamu.",
      "Memperbarui atau memperbaiki data yang tidak akurat.",
      "Meminta penghapusan data atau menarik persetujuan, selama tidak bertentangan dengan kewajiban hukum kami (misalnya pencatatan transaksi).",
      "Mengajukan keberatan atau pembatasan atas pemrosesan tertentu.",
    ],
    after: [
      "Untuk menggunakan hak ini, hubungi kami lewat kontak di bagian bawah halaman. Kami dapat meminta verifikasi identitas terlebih dahulu.",
    ],
  },
  {
    title: "Pengguna di Bawah Umur",
    body: [
      "Layanan kami dapat digunakan oleh pelajar. Pengguna di bawah 18 tahun sebaiknya mendaftar dan membeli dengan sepengetahuan dan persetujuan orang tua atau wali. Jika kamu orang tua atau wali dan ingin data anak kamu diperiksa atau dihapus, silakan hubungi kami.",
    ],
  },
  {
    title: "Perubahan Kebijakan",
    body: [
      "Kami dapat memperbarui kebijakan ini sewaktu-waktu. Versi terbaru selalu tersedia di halaman ini beserta tanggal pembaruannya.",
    ],
  },
  contactSection("Kontak", "kebijakan privasi ini atau data pribadi kamu"),
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Kebijakan Privasi"
      intro={`Halaman ini menjelaskan bagaimana ${siteConfig.name} mengumpulkan, menggunakan, dan melindungi data pribadi kamu.`}
      updated={LEGAL_UPDATED}
      sections={sections}
    />
  );
}