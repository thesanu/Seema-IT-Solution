import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TechStackSection from "@/components/home/TechStackSection";
import ProductsSection from "@/components/home/ProductsSection";
import ClientsStrip from "@/components/home/ClientsStrip";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import LatestBlogSection from "@/components/home/LatestBlogSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Seema IT Solutions | Web, Software & App Development — Muzaffarpur",
  description:
    "Professional IT company in Muzaffarpur, Bihar. Web development, custom software, ERP systems, mobile apps, digital marketing and GST filing services.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <TechStackSection />
      <ProductsSection />
      <ClientsStrip />
      <TestimonialsSection />
      <LatestBlogSection />
      <CtaSection />
    </>
  );
}
