"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p === 0 ? TESTIMONIALS.length - 1 : p - 1));
  const next = () => setActive((p) => (p + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[active];

  return (
    <section className="section-pad bg-brand-dark">
      <div className="container-site">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Testimonials</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 text-center">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>

            <blockquote className="text-white/80 text-lg leading-relaxed mb-8 italic">
              "{t.review}"
            </blockquote>

            <div>
              <div className="font-display font-bold text-white text-base">{t.name}</div>
              <div className="text-brand-accent text-sm mt-1">{t.designation}, {t.company}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? "w-6 h-2 bg-brand-accent" : "w-2 h-2 bg-white/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
