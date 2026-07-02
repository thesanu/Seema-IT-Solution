import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Code2, Smartphone, TrendingUp, Palette, Server, MessageSquare, CreditCard, FileText, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore all services offered by Seema IT Solutions — web development, software, mobile apps, digital marketing, GST filing, and more.",
  alternates: { canonical: "/services" },
  openGraph: { title: "IT Services in Muzaffarpur, Bihar", description: "Explore all services offered by Seema IT Solutions — web development, software, mobile apps, digital marketing, GST filing, and more.", url: "/services", type: "website" },
};

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={28} />,
  Code2: <Code2 size={28} />,
  Smartphone: <Smartphone size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  Palette: <Palette size={28} />,
  Server: <Server size={28} />,
  MessageSquare: <MessageSquare size={28} />,
  CreditCard: <CreditCard size={28} />,
  FileText: <FileText size={28} />,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Services</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Everything You Need<br />Under One Roof</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Nine core services covering the full digital lifecycle — from idea to launch to growth.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl p-7 border border-brand-border hover:border-brand-primary/40 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  {iconMap[service.icon]}
                </div>
                <h2 className="font-display font-bold text-brand-dark text-xl mb-2 group-hover:text-brand-primary transition-colors">
                  {service.title}
                </h2>
                <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{service.shortDesc}</p>
                <ul className="flex flex-col gap-1 mb-5">
                  {service.features.slice(0, 3).map((f) => (
                    <li key={f} className="text-xs text-brand-muted flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-1 text-brand-primary text-sm font-semibold">
                  Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
