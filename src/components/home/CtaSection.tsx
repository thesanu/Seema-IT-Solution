"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export default function CtaSection() {
  return (
    <section className="section-pad bg-brand-bg relative overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-brand-primary/5 pointer-events-none"
      />
      <div className="container-site text-center relative z-10">
        <Reveal>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-4">
            Got a Project in Mind?
          </h2>
          <p className="text-brand-muted text-lg max-w-lg mx-auto mb-8">
            Share your idea with us and get a clear scope, timeline, and cost estimate — completely free.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/20"
              >
                Start a Conversation <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-2 border-brand-primary text-brand-primary px-8 py-3.5 rounded-xl font-semibold hover:bg-brand-primary hover:text-white transition-colors"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
