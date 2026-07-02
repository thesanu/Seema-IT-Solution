"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Reveal } from "@/components/motion/Reveal";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const prev = () => {
    setDirection(-1);
    setActive((p) => (p === 0 ? TESTIMONIALS.length - 1 : p - 1));
  };
  const next = () => {
    setDirection(1);
    setActive((p) => (p + 1) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section className="section-pad bg-brand-dark overflow-hidden">
      <div className="container-site">
        <Reveal className="text-center mb-14">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Testimonials</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            What Our Clients Say
          </h2>
        </Reveal>

        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 text-center overflow-hidden min-h-[320px] flex items-center justify-center">
            <Quote size={80} className="absolute top-6 left-6 text-white/5" />
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.06 }}
                    >
                      <Star size={20} className="text-yellow-400 fill-yellow-400" />
                    </motion.span>
                  ))}
                </div>

                <blockquote className="text-white/80 text-lg leading-relaxed mb-8 italic">
                  &quot;{t.review}&quot;
                </blockquote>

                <div>
                  <div className="font-display font-bold text-white text-base">{t.name}</div>
                  <div className="text-brand-accent text-sm mt-1">{t.designation}, {t.company}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? "w-6 h-2 bg-brand-accent" : "w-2 h-2 bg-white/30"
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
