import Link from "next/link";
import { Globe, Code2, Smartphone, TrendingUp, Palette, Server, MessageSquare, CreditCard, FileText, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={24} />,
  Code2: <Code2 size={24} />,
  Smartphone: <Smartphone size={24} />,
  TrendingUp: <TrendingUp size={24} />,
  Palette: <Palette size={24} />,
  Server: <Server size={24} />,
  MessageSquare: <MessageSquare size={24} />,
  CreditCard: <CreditCard size={24} />,
  FileText: <FileText size={24} />,
};

export default function ServicesSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">What We Do</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-4">
            Services Built Around<br className="hidden sm:block" /> Your Business Goals
          </h2>
          <p className="text-brand-muted text-lg max-w-xl mx-auto">
            From code to campaigns — we cover the full spectrum of digital services so you don't have to look anywhere else.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group bg-brand-bg rounded-2xl p-6 border border-brand-border hover:border-brand-primary/30 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                {iconMap[service.icon]}
              </div>
              <h3 className="font-display font-semibold text-brand-dark text-lg mb-2 group-hover:text-brand-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">{service.shortDesc}</p>
              <div className="flex items-center gap-1 text-brand-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-xl font-semibold hover:bg-brand-primary hover:text-white transition-colors"
          >
            View All Services <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
