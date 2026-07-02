"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";

const slides = [
  {
    eyebrow: "Web Development",
    headline: "Websites That Work\nAs Hard As You Do",
    sub: "Fast, responsive, and SEO-ready web applications built with modern frameworks — crafted for real business outcomes.",
    cta: { label: "See Web Services", href: "/services/web-development" },
  },
  {
    eyebrow: "Custom Software",
    headline: "ERP & Business Software\nBuilt for Your Workflow",
    sub: "End-to-end desktop and enterprise software solutions — inventory, invoicing, reporting — all running offline and on your terms.",
    cta: { label: "Explore Software", href: "/services/software-development" },
  },
  {
    eyebrow: "Digital Marketing",
    headline: "Get Found. Get Leads.\nGrow Your Business.",
    sub: "SEO, social media, and paid campaigns that bring the right audience to your door — not just traffic, but actual customers.",
    cta: { label: "Boost Your Reach", href: "/services/digital-marketing" },
  },
  {
    eyebrow: "Mobile Apps",
    headline: "Your Business in\nEvery Customer's Pocket",
    sub: "Android and iOS apps designed for real users — intuitive, performant, and built to scale as your business grows.",
    cta: { label: "Build Your App", href: "/services/mobile-app-development" },
  },
];

const textVariants = {
  enter: { opacity: 0, y: 24 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const blob1X = useTransform(mx, [-1, 1], [-20, 20]);
  const blob1Y = useTransform(my, [-1, 1], [-20, 20]);
  const blob2X = useTransform(mx, [-1, 1], [15, -15]);
  const blob2Y = useTransform(my, [-1, 1], [15, -15]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const goTo = (i: number) => setActive(i);
  const slide = slides[active];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-bg"
    >
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          style={{ x: blob1X, y: blob1Y }}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-primary/5 translate-x-1/3 -translate-y-1/3"
        />
        <motion.div
          style={{ x: blob2X, y: blob2Y }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-accent/5 -translate-x-1/3 translate-y-1/3"
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dot" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#1565C0" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot)" />
        </svg>
      </div>

      <div className="container-site relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial="enter"
              animate="center"
              exit="exit"
              variants={textVariants}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse" />
                {slide.eyebrow}
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-tight mb-6">
                {slide.headline.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {i === 1 ? <span className="text-brand-primary">{line}</span> : line}
                  </span>
                ))}
              </h1>

              <p className="text-brand-muted text-lg leading-relaxed mb-10 max-w-xl">{slide.sub}</p>

              <div className="flex flex-wrap items-center gap-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href={slide.cta.href}
                    className="inline-flex items-center gap-2 bg-brand-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/20"
                  >
                    {slide.cta.label}
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-brand-dark font-semibold hover:text-brand-primary transition-colors"
                >
                  Get a Free Quote <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex items-center gap-2 mt-16"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === active ? "w-8 h-2 bg-brand-primary" : "w-2 h-2 bg-brand-border hover:bg-brand-muted"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
          <span className="ml-4 text-brand-muted text-xs font-medium">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </motion.div>
      </div>

      <div className="hidden xl:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-4">
        {[
          { val: "9+", label: "Services" },
          { val: "3+", label: "Projects Live" },
          { val: "100%", label: "Satisfaction" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 0.3 + i * 0.15, duration: 0.5 },
              x: { delay: 0.3 + i * 0.15, duration: 0.5 },
              y: { duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
            }}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl px-6 py-4 shadow-card border border-brand-border text-center min-w-[120px]"
          >
            <AnimatedCounter value={stat.val} className="font-display font-bold text-2xl text-brand-primary block" />
            <div className="text-brand-muted text-xs font-medium mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
