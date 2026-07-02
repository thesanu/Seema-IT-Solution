import type { Metadata } from "next";
import Link from "next/link";
import { Monitor, Globe, CheckCircle, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore software products built by Seema IT Solutions — ERP systems, inventory applications, and web platforms.",
  alternates: { canonical: "/products" },
  openGraph: { title: "Software Products by Seema IT Solutions", description: "Explore software products built by Seema IT Solutions — ERP systems, inventory applications, and web platforms.", url: "/products", type: "website" },
};

const typeIcon: Record<string, React.ReactNode> = {
  Desktop: <Monitor size={20} />,
  Web: <Globe size={20} />,
};

const statusColors: Record<string, string> = {
  Live: "bg-green-50 text-green-700 border-green-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
};

export default function ProductsPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Products</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Software We&apos;ve Built</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Real products delivering real value — from desktop ERP systems to modern web platforms.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.slug} className="bg-white rounded-2xl border border-brand-border hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
                <div className="bg-brand-primary/5 border-b border-brand-border px-7 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                      {typeIcon[product.type]}
                    </div>
                    <span className="text-brand-muted text-sm font-medium">{product.type}</span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColors[product.status]}`}>
                    {product.status}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h2 className="font-display font-bold text-brand-dark text-xl mb-2">{product.title}</h2>
                  <p className="text-brand-muted text-sm leading-relaxed mb-5">{product.longDesc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {product.tech.map((t) => (
                      <span key={t} className="text-xs font-semibold bg-brand-primary/8 text-brand-primary px-3 py-1 rounded-lg">{t}</span>
                    ))}
                  </div>
                  <ul className="grid grid-cols-2 gap-1.5 mb-6 flex-1">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-brand-muted">
                        <CheckCircle size={12} className="text-brand-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:gap-3 transition-all mt-auto"
                  >
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
