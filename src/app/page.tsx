import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import ProductPreview from "@/components/home/ProductPreview";
import VoucherSection from "@/components/home/VoucherSection";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ProductPreview />
      <VoucherSection />
      <CTA />
    </>
  );
}
