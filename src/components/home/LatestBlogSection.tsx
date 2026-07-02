"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

export default function LatestBlogSection() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="section-pad bg-brand-bg overflow-hidden">
      <div className="container-site">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">From the Blog</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark">Guides &amp; Insights</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:gap-3 transition-all shrink-0">
            View all articles <ArrowRight size={16} />
          </Link>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 sm:grid-cols-3 gap-6" stagger={0.1}>
          {posts.map((post) => (
            <RevealItem key={post.slug}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block bg-white rounded-2xl p-6 border border-brand-border hover:border-brand-primary/30 hover:shadow-card-hover transition-all duration-300 h-full flex flex-col"
                >
                  <span className="text-brand-primary text-xs font-semibold uppercase tracking-wider mb-3">{post.category}</span>
                  <h3 className="font-display font-semibold text-brand-dark text-base mb-3 leading-snug group-hover:text-brand-primary transition-colors flex-1">
                    {post.title}
                  </h3>
                  <span className="flex items-center gap-1.5 text-brand-muted text-xs">
                    <Clock size={12} /> {post.readMinutes} min read
                  </span>
                </Link>
              </motion.div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
