"use client";

import { motion } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

const CLIENTS = [
  { name: "Rajan and Ranjan Enterprises", tag: "Desktop ERP Solution" },
  { name: "Krishva International", tag: "Corporate Website" },
  { name: "Lakshya Family NGO", tag: "Digital Support" },
];

export default function ClientsStrip() {
  return (
    <section className="py-16 bg-white border-y border-brand-border overflow-hidden">
      <div className="container-site">
        <Reveal className="text-center mb-10">
          <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-2">Trusted By</span>
          <h3 className="font-display font-bold text-2xl text-brand-dark">Businesses We&apos;ve Partnered With</h3>
        </Reveal>

        <RevealStagger className="flex flex-wrap justify-center gap-5" stagger={0.1}>
          {CLIENTS.map((client) => (
            <RevealItem key={client.name}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-center gap-4 bg-brand-bg border border-brand-border rounded-2xl px-6 py-4 min-w-[240px]"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold text-base shrink-0">
                  {client.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display font-semibold text-brand-dark text-sm leading-snug">{client.name}</div>
                  <div className="text-brand-muted text-xs mt-0.5">{client.tag}</div>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
