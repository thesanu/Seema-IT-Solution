import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/lib/constants";
import ServiceFaqAccordion from "@/components/services/ServiceFaqAccordion";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sits.com";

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
    title: `${service.title} | ${service.keyword}`,
    description: service.longDesc.slice(0, 155),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — ${COMPANY.name}`,
      description: service.shortDesc,
      url: `/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);
  const pageUrl = `${BASE_URL}/services/${service.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.longDesc,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: "IN",
    url: pageUrl,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} /> All Services
          </Link>
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">{service.keyword}</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">{service.title}</h1>
          <p className="text-white/70 text-xl max-w-2xl">{service.shortDesc}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl text-brand-dark mb-5">Overview</h2>
              <p className="text-brand-muted leading-relaxed text-lg mb-6">{service.longDesc}</p>
              <p className="text-brand-muted leading-relaxed text-lg mb-8">{service.secondaryDesc}</p>

              <h3 className="font-display font-semibold text-xl text-brand-dark mb-5">What&apos;s Included</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-12">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 bg-brand-bg rounded-xl px-4 py-3 border border-brand-border">
                    <CheckCircle2 size={16} className="text-brand-primary shrink-0" />
                    <span className="text-brand-dark text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-semibold text-xl text-brand-dark mb-5">Frequently Asked Questions</h3>
              <ServiceFaqAccordion faqs={service.faqs} />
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
