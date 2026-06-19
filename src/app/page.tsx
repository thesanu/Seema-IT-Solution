import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import TechStackSection from "@/components/home/TechStackSection";
import ProductsSection from "@/components/home/ProductsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Seema IT Solutions | Web, Software & App Development — Muzaffarpur",
  description:
    "Professional IT company in Muzaffarpur, Bihar. Web development, custom software, ERP systems, mobile apps, digital marketing and GST filing services.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <TechStackSection />
      <ProductsSection />
      <TestimonialsSection />

      <section className="section-pad bg-brand-bg">
        <div className="container-site text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-4">
            Got a Project in Mind?
          </h2>
          <p className="text-brand-muted text-lg max-w-lg mx-auto mb-8">
            Share your idea with us and get a clear scope, timeline, and cost estimate — completely free.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/20"
            >
              Start a Conversation <ArrowRight size={18} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-2 border-brand-primary text-brand-primary px-8 py-3.5 rounded-xl font-semibold hover:bg-brand-primary hover:text-white transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
