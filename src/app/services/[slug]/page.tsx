import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { SERVICES } from "@/data/services";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} /> All Services
          </Link>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">{service.title}</h1>
          <p className="text-white/70 text-xl max-w-2xl">{service.shortDesc}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl text-brand-dark mb-5">Overview</h2>
              <p className="text-brand-muted leading-relaxed text-lg mb-8">{service.longDesc}</p>

              <h3 className="font-display font-semibold text-xl text-brand-dark mb-5">What&apos;s Included</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 bg-brand-bg rounded-xl px-4 py-3 border border-brand-border">
                    <CheckCircle2 size={16} className="text-brand-primary shrink-0" />
                    <span className="text-brand-dark text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-brand-bg rounded-2xl p-6 border border-brand-border sticky top-24">
                <h3 className="font-display font-bold text-brand-dark text-lg mb-2">Interested?</h3>
                <p className="text-brand-muted text-sm mb-5 leading-relaxed">
                  Get a free consultation and project estimate for your {service.title.toLowerCase()} requirements.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-brand-primary text-white w-full py-3 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors mb-3"
                >
                  Get a Free Quote <ArrowRight size={15} />
                </Link>
                <a
                  href="https://wa.me/918340718625"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-brand-border text-brand-dark w-full py-3 rounded-xl font-semibold text-sm hover:border-brand-primary hover:text-brand-primary transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* Other Services */}
          <div className="mt-16 pt-12 border-t border-brand-border">
            <h3 className="font-display font-bold text-xl text-brand-dark mb-6">Other Services</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="bg-brand-bg rounded-xl p-5 border border-brand-border hover:border-brand-primary/40 hover:shadow-card transition-all group"
                >
                  <h4 className="font-semibold text-brand-dark mb-1 group-hover:text-brand-primary transition-colors">{s.title}</h4>
                  <p className="text-brand-muted text-xs leading-relaxed">{s.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
