import type { Metadata } from "next";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

const CLIENTS = [
  { name: "Rajan and Ranjan Enterprises", tag: "Desktop ERP Solution" },
  { name: "Krishva International", tag: "Corporate Website" },
  { name: "Lakshya Family NGO", tag: "Digital Support" },
];

export const metadata: Metadata = {
  title: "Clients",
  description: "Trusted by businesses across Bihar — see what our clients say about Seema IT Solutions.",
  alternates: { canonical: "/clients" },
  openGraph: { title: "Our Clients", description: "Trusted by businesses across Bihar — see what our clients say about Seema IT Solutions.", url: "/clients", type: "website" },
};

export default function ClientsPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Clients</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Trusted By Businesses</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            We build lasting partnerships, not just one-off projects. Here&apos;s what our clients say.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          {/* Client badges */}
          <div className="text-center mb-14">
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Clients</span>
            <h2 className="font-display font-bold text-3xl text-brand-dark mb-4">Companies We&apos;ve Worked With</h2>
            <p className="text-brand-muted max-w-lg mx-auto">
              We&apos;re proud to be working with businesses and organisations across Muzaffarpur, Bihar and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="bg-white rounded-2xl border border-brand-border p-6 flex items-center gap-4 hover:border-brand-primary/30 hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold text-lg shrink-0">
                  {client.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-semibold text-brand-dark text-sm leading-snug">{client.name}</div>
                  <div className="text-brand-muted text-xs mt-0.5">{client.tag}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="text-center mb-12">
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Reviews</span>
            <h2 className="font-display font-bold text-3xl text-brand-dark">What Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-7 border border-brand-border flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-brand-muted text-sm leading-relaxed italic flex-1 mb-6">&quot;{t.review}&quot;</p>
                <div>
                  <div className="font-display font-bold text-brand-dark">{t.name}</div>
                  <div className="text-brand-primary text-xs mt-0.5">{t.designation}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
