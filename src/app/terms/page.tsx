import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";
import { LEGAL_UPDATED, contactSection, type LegalSection } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: `Syarat dan ketentuan penggunaan layanan dan pembelian voucher WiFi di ${siteConfig.name}.`,
};

const sections: LegalSection[] = [
  {
    title: "Penerimaan Syarat",
    body: [
      `Dengan mengakses situs ini, membuat akun, atau membeli voucher di ${siteConfig.name} (dioperasikan oleh ${siteConfig.legalName}), kamu menyatakan telah membaca, memahami, dan menyetujui Syarat & Ketentuan ini. Jika kamu tidak setuju, mohon tidak menggunakan layanan kami.`,
      "Pengguna di bawah 18 tahun sebaiknya menggunakan layanan ini dengan sepengetahuan dan persetujuan orang tua atau wali.",
    ],
  },
  {
    title: "Layanan Kami",
    body: [
      `${siteConfig.name} menyediakan layanan jaringan dan internet, termasuk penjualan voucher akses WiFi untuk area tertentu. Voucher dibeli secara online dan hanya berlaku di area yang kamu pilih saat membeli.`,
    ],
  },
  {
    title: "Akun Pengguna",
    list: [
      "Kamu dapat mendaftar menggunakan email dan kata sandi, atau menggunakan akun Google.",
      "Data yang kamu berikan harus benar dan terbaru.",
      "Kamu bertanggung jawab menjaga kerahasiaan akun dan semua aktivitas yang terjadi di dalamnya.",
      "Kami berhak menangguhkan atau menutup akun yang dipakai untuk penyalahgunaan atau melanggar ketentuan ini.",
    ],
  },
  {
    title: "Harga dan Pembayaran",
    list: [
      "Harga ditampilkan dalam Rupiah (IDR). Harga yang berlaku adalah harga yang tampil saat kamu membuat pesanan.",
      "Pembayaran dilakukan online melalui QRIS yang diproses oleh penyedia pembayaran pihak ketiga. Kami tidak menyimpan data rekening atau dompet digital kamu.",
      "Pesanan yang belum dibayar akan kedaluwarsa otomatis setelah batas waktu yang tertera di halaman pembayaran.",
      "Pesanan dianggap sah setelah pembayaran terkonfirmasi oleh sistem kami.",
    ],
  },
  {
    title: "Pengiriman Kode Voucher",
    body: [
      "Setelah pembayaran terkonfirmasi, kode voucher ditampilkan di halaman pesanan pada Dashboard kamu. Kode juga dapat dikirim ke nomor WhatsApp atau email yang kamu isi saat checkout.",
    ],
    list: [
      "Pastikan nomor WhatsApp dan email yang kamu isi sudah benar.",
      "Jaga kerahasiaan kode. Kode yang dipakai pihak lain akibat kelalaian kamu bukan tanggung jawab kami.",
    ],
  },
  {
    title: "Penggunaan Voucher",
    list: [
      "Voucher hanya berlaku di area yang dipilih saat pembelian dan tidak dapat dipindahkan ke area lain.",
      "Masa berlaku, jam aktif, dan kuota mengikuti keterangan pada voucher saat dibeli.",
      "Setiap kode hanya dapat diaktifkan satu kali.",
      "Voucher yang tidak dipakai hingga masa berlakunya berakhir dinyatakan hangus.",
    ],
  },
  {
    title: "Larangan",
    body: [
      "Kamu setuju untuk tidak melakukan hal-hal berikut. Pelanggaran dapat berakibat kode dinonaktifkan atau akun ditutup tanpa pengembalian dana.",
    ],
    list: [
      "Menjual kembali, membagikan secara massal, atau memperdagangkan kode voucher tanpa izin tertulis dari kami.",
      "Menggunakan jaringan untuk kegiatan yang melanggar hukum, termasuk mengakses atau menyebarkan konten ilegal.",
      "Mengganggu, memindai, meretas, atau merusak jaringan, sistem, atau perangkat kami maupun pengguna lain.",
      "Mencoba memperoleh kode voucher dengan cara yang tidak sah.",
    ],
  },
  {
    title: "Ketersediaan dan Kualitas Layanan",
    body: [
      "Kami berupaya menjaga layanan WiFi tetap stabil, tetapi kecepatan dan ketersediaan dapat dipengaruhi kondisi jaringan, listrik, perangkat, jumlah pengguna, pemeliharaan, serta faktor lain di luar kendali kami. Kami tidak menjamin layanan bebas gangguan. Jika gangguan berasal dari pihak kami, penyelesaiannya mengikuti Kebijakan Refund.",
    ],
  },
  {
    title: "Refund",
    body: [
      "Pengembalian dana diatur dalam Kebijakan Refund, yang merupakan bagian tak terpisahkan dari Syarat & Ketentuan ini.",
    ],
  },
  {
    title: "Data Pribadi",
    body: ["Pengumpulan dan penggunaan data pribadi kamu diatur dalam Kebijakan Privasi kami."],
  },
  {
    title: "Batasan Tanggung Jawab",
    body: [
      "Sejauh diizinkan hukum, tanggung jawab kami atas klaim terkait layanan terbatas pada nilai pembelian voucher yang bersangkutan. Kami tidak bertanggung jawab atas kerugian tidak langsung, kehilangan data, atau kerusakan perangkat yang timbul dari penggunaan jaringan.",
      "Ketentuan ini tidak mengurangi hak kamu sebagai konsumen berdasarkan peraturan perundang-undangan yang berlaku, termasuk Undang-Undang Perlindungan Konsumen.",
    ],
  },
  {
    title: "Perubahan Ketentuan",
    body: [
      "Kami dapat memperbarui Syarat & Ketentuan, harga, atau layanan sewaktu-waktu. Versi terbaru selalu tersedia di halaman ini beserta tanggal pembaruannya. Perubahan tidak memengaruhi pesanan yang sudah kamu bayar sebelum perubahan berlaku.",
    ],
  },
  {
    title: "Hukum yang Berlaku dan Penyelesaian Sengketa",
    body: [
      "Syarat & Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan akan diselesaikan terlebih dahulu secara musyawarah. Jika tidak tercapai kesepakatan, penyelesaian dilakukan melalui pengadilan yang berwenang di Indonesia.",
    ],
  },
  contactSection(),
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Syarat & Ketentuan"
      intro={`Halaman ini mengatur penggunaan situs dan pembelian voucher di ${siteConfig.name}. Mohon dibaca sebelum melakukan pembelian.`}
      updated={LEGAL_UPDATED}
      sections={sections}
    />
  );
}