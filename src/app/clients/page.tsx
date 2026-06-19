import type { Metadata } from "next";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Clients",
  description: "Trusted by businesses across Bihar — see what our clients say about Seema IT Solutions.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Clients</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Trusted By Businesses</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            We build lasting partnerships, not just one-off projects. Here's what our clients say.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          {/* Placeholder client logos */}
          <div className="text-center mb-14">
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Clients</span>
            <h2 className="font-display font-bold text-3xl text-brand-dark mb-4">Companies We've Worked With</h2>
            <p className="text-brand-muted max-w-lg mx-auto">
              Client logos coming soon. We're proud to be working with businesses across Muzaffarpur, Bihar and beyond.
            </p>
          </div>

          {/* Client logo placeholders */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-20">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl h-20 border border-brand-border flex items-center justify-center"
              >
                <span className="text-brand-border font-semibold text-sm">Client {i + 1}</span>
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
                <p className="text-brand-muted text-sm leading-relaxed italic flex-1 mb-6">"{t.review}"</p>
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
