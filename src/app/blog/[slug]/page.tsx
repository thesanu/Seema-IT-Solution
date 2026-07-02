import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { SERVICES } from "@/data/services";
import BlogContent from "@/components/blog/BlogContent";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sits.com";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedService = SERVICES.find((s) => s.slug === post.relatedServiceSlug);
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const pageUrl = `${BASE_URL}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "Seema IT Solutions" },
    publisher: { "@id": `${BASE_URL}/#organization` },
    url: pageUrl,
    mainEntityOfPage: pageUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
    ],
  };

  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} /> All Articles
          </Link>
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">{post.category}</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl mb-5 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-5 text-white/60 text-sm">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {formattedDate}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readMinutes} min read</span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site max-w-3xl">
          <BlogContent content={post.content} />

          {relatedService && (
            <div className="mt-12 bg-brand-bg border border-brand-border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-brand-muted text-xs font-semibold uppercase tracking-wider mb-1">Related Service</div>
                <div className="font-display font-bold text-brand-dark">{relatedService.title}</div>
              </div>
              <Link
                href={`/services/${relatedService.slug}`}
                className="inline-flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors shrink-0"
              >
                View Service <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <div className="mt-16 pt-12 border-t border-brand-border">
            <h3 className="font-display font-bold text-xl text-brand-dark mb-6">More Articles</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="bg-brand-bg rounded-xl p-5 border border-brand-border hover:border-brand-primary/40 hover:shadow-card transition-all group"
                >
                  <h4 className="font-semibold text-brand-dark text-sm mb-1 group-hover:text-brand-primary transition-colors leading-snug">{p.title}</h4>
                  <p className="text-brand-muted text-xs leading-relaxed">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
