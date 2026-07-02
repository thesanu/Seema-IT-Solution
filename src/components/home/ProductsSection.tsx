"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, Globe, ArrowRight, CheckCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

const typeIcon: Record<string, React.ReactNode> = {
  Desktop: <Monitor size={20} />,
  Web: <Globe size={20} />,
};

const statusColors: Record<string, string> = {
  Live: "bg-green-50 text-green-700 border-green-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
};

export default function ProductsSection() {
  return (
    <section className="section-pad bg-white overflow-hidden">
      <div className="container-site">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Products</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark">
              Software We&apos;ve Built
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:gap-3 transition-all shrink-0"
          >
            View all products <ArrowRight size={16} />
          </Link>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
          {PRODUCTS.map((product) => (
            <RevealItem key={product.slug}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="bg-brand-bg rounded-2xl border border-brand-border hover:shadow-card-hover transition-shadow duration-300 flex flex-col overflow-hidden h-full"
              >
                {/* Card Header */}
                <div className="bg-brand-primary/5 border-b border-brand-border px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                      {typeIcon[product.type]}
                    </div>
                    <span className="text-brand-muted text-sm font-medium">{product.type} App</span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColors[product.status]}`}>
                    {product.status}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-brand-dark text-lg mb-2">{product.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{product.shortDesc}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {product.tech.map((t) => (
                      <span key={t} className="text-xs font-medium bg-brand-primary/8 text-brand-primary px-3 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="flex flex-col gap-1.5 mb-6">
                    {product.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-brand-muted">
                        <CheckCircle size={13} className="text-brand-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-brand-primary text-sm font-semibold hover:gap-3 transition-all mt-auto"
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
