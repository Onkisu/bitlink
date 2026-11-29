export type { Area, Voucher } from "@/types/catalog";
export { formatRupiah, voucherSchedule } from "@/lib/format";

export type Product = {
  slug: string;
  name: string;
  description: string;
  icon: "router" | "network" | "cable";
};

export const products: Product[] = [
  {
    slug: "instalasi-jaringan",
    name: "Instalasi Jaringan",
    description: "Pemasangan jaringan LAN dan WiFi untuk kantor, ruko, dan rumah.",
    icon: "network",
  },
  {
    slug: "perangkat-jaringan",
    name: "Perangkat Jaringan",
    description: "Router, access point, dan switch dari brand terpercaya.",
    icon: "router",
  },
  {
    slug: "kabel-fiber-optik",
    name: "Kabel & Fiber Optik",
    description: "Penarikan kabel UTP dan fiber optik dengan hasil rapi.",
    icon: "cable",
  },
];