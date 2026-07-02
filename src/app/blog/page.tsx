import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on web development, software, GST filing, SEO, and mobile apps from the Seema IT Solutions team.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Seema IT Solutions",
    description: "Practical guides on web development, software, GST filing, SEO, and mobile apps from the Seema IT Solutions team.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Blog</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Guides &amp; Insights</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Practical, no-fluff articles on web development, software, compliance, and marketing — written from real project experience.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl p-7 border border-brand-border hover:border-brand-primary/40 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <span className="text-brand-primary text-xs font-semibold uppercase tracking-wider mb-3">{post.category}</span>
                <h2 className="font-display font-bold text-brand-dark text-lg mb-3 leading-snug group-hover:text-brand-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-brand-muted">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} /> {post.readMinutes} min read
                  </span>
                  <span className="flex items-center gap-1 text-brand-primary font-semibold">
                    Read <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
