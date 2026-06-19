"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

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

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => {
    if (i === active) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(i);
      setAnimating(false);
    }, 200);
  };

  const slide = slides[active];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-bg">
      {/* Background geometry */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-primary/5 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-accent/5 -translate-x-1/3 translate-y-1/3" />
        {/* Grid dots */}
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
          {/* Eyebrow */}
          <div
            className={`inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 transition-all duration-300 ${
              animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
            }`}
          >
            <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse" />
            {slide.eyebrow}
          </div>

          {/* Headline */}
          <h1
            className={`font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-tight mb-6 transition-all duration-300 ${
              animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            }`}
            style={{ transitionDelay: animating ? "0ms" : "50ms" }}
          >
            {slide.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <span className="text-brand-primary">{line}</span> : line}
              </span>
            ))}
          </h1>

          {/* Sub */}
          <p
            className={`text-brand-muted text-lg leading-relaxed mb-10 max-w-xl transition-all duration-300 ${
              animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            }`}
            style={{ transitionDelay: animating ? "0ms" : "100ms" }}
          >
            {slide.sub}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap items-center gap-4 transition-all duration-300 ${
              animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            }`}
            style={{ transitionDelay: animating ? "0ms" : "150ms" }}
          >
            <Link
              href={slide.cta.href}
              className="inline-flex items-center gap-2 bg-brand-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/20"
            >
              {slide.cta.label}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-brand-dark font-semibold hover:text-brand-primary transition-colors"
            >
              Get a Free Quote <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center gap-2 mt-16">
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
        </div>
      </div>

      {/* Floating stat cards */}
      <div className="hidden xl:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-4">
        {[
          { val: "9+", label: "Services" },
          { val: "3+", label: "Projects Live" },
          { val: "100%", label: "Satisfaction" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl px-6 py-4 shadow-card border border-brand-border text-center min-w-[120px]"
          >
            <div className="font-display font-bold text-2xl text-brand-primary">{stat.val}</div>
            <div className="text-brand-muted text-xs font-medium mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
