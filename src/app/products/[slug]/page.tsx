import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return { title: product.title, description: product.shortDesc };
}

const statusColors: Record<string, string> = {
  Live: "bg-green-50 text-green-700 border-green-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const others = PRODUCTS.filter((p) => p.slug !== slug);

  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <Link href="/products" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} /> All Products
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColors[product.status]}`}>
              {product.status}
            </span>
            <span className="text-white/40 text-sm">{product.type} Application</span>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">{product.title}</h1>
          <p className="text-white/70 text-xl max-w-2xl">{product.shortDesc}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl text-brand-dark mb-5">About This Product</h2>
              <p className="text-brand-muted leading-relaxed text-lg mb-10">{product.longDesc}</p>

              <h3 className="font-display font-semibold text-xl text-brand-dark mb-5">Features</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {product.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 bg-brand-bg rounded-xl px-4 py-3 border border-brand-border">
                    <CheckCircle2 size={16} className="text-brand-primary shrink-0" />
                    <span className="text-brand-dark text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <h3 className="font-display font-semibold text-xl text-brand-dark mb-4">Technology Stack</h3>
              <div className="flex flex-wrap gap-3">
                {product.tech.map((t) => (
                  <span key={t} className="bg-brand-primary text-white px-4 py-2 rounded-xl text-sm font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-brand-bg rounded-2xl p-6 border border-brand-border sticky top-24">
                <h3 className="font-display font-bold text-brand-dark text-lg mb-2">Need Something Similar?</h3>
                <p className="text-brand-muted text-sm mb-5 leading-relaxed">
                  We can build a custom version of this product tailored to your specific business workflow.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-brand-primary text-white w-full py-3 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors mb-3"
                >
                  Request a Custom Build <ArrowRight size={15} />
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

          {others.length > 0 && (
            <div className="mt-16 pt-12 border-t border-brand-border">
              <h3 className="font-display font-bold text-xl text-brand-dark mb-6">Other Products</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {others.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="bg-brand-bg rounded-xl p-5 border border-brand-border hover:border-brand-primary/40 hover:shadow-card transition-all group"
                  >
                    <h4 className="font-semibold text-brand-dark mb-1 group-hover:text-brand-primary transition-colors">{p.title}</h4>
                    <p className="text-brand-muted text-xs leading-relaxed">{p.shortDesc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
