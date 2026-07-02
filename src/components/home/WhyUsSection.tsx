"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, HeartHandshake, Clock } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";

const stats = [
  { value: "3+", label: "Projects Delivered" },
  { value: "9+", label: "Services Offered" },
  { value: "2026", label: "Founded" },
  { value: "100%", label: "On-Time Delivery" },
];

const reasons = [
  {
    icon: <Zap size={20} />,
    title: "Fast Turnaround",
    desc: "We work efficiently without cutting corners — delivering production-ready code on schedule.",
  },
  {
    icon: <CheckCircle2 size={20} />,
    title: "Production-Grade Quality",
    desc: "Every project follows industry best practices — clean architecture, tested, and built to last.",
  },
  {
    icon: <HeartHandshake size={20} />,
    title: "Client-First Approach",
    desc: "We listen before we build. Your requirements, your workflow, your success — that's our priority.",
  },
  {
    icon: <Clock size={20} />,
    title: "Long-term Support",
    desc: "We don't vanish after launch. We're here for maintenance, updates, and scaling as you grow.",
  },
];

const processSteps = [
  { step: "01", title: "Discovery & Planning", desc: "We understand your business, goals, and constraints before writing a single line." },
  { step: "02", title: "Design & Architecture", desc: "System design, UI wireframes, and tech stack selection tailored to your needs." },
  { step: "03", title: "Development & Testing", desc: "Agile sprints with regular demos, code reviews, and QA at every stage." },
  { step: "04", title: "Deployment & Support", desc: "Production deployment with monitoring, documentation, and ongoing support." },
];

export default function WhyUsSection() {
  return (
    <>
      {/* Stats Bar */}
      <section className="bg-brand-primary py-14 overflow-hidden">
        <div className="container-site">
          <RevealStagger className="grid grid-cols-2 lg:grid-cols-4 gap-8" stagger={0.12}>
            {stats.map((stat) => (
              <RevealItem key={stat.label} className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  className="font-display font-bold text-4xl lg:text-5xl text-white mb-1 block"
                />
                <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-pad bg-brand-bg overflow-hidden">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <Reveal direction="right">
              <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Why Choose Us</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-5 leading-tight">
                We Build Software.<br />You Build Your Business.
              </h2>
              <p className="text-brand-muted text-lg leading-relaxed mb-8">
                Seema IT Solutions is a focused team of developers, designers, and marketers based in Muzaffarpur, Bihar. We work with small businesses and enterprises to deliver digital products that actually solve problems — not just look good.
              </p>
              <RevealStagger className="flex flex-col gap-4" stagger={0.1}>
                {reasons.map((r) => (
                  <RevealItem key={r.title} direction="up" className="flex gap-4 items-start group">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.08 }}
                      className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0"
                    >
                      {r.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-display font-semibold text-brand-dark mb-1">{r.title}</h4>
                      <p className="text-brand-muted text-sm leading-relaxed">{r.desc}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>
            </Reveal>

            {/* Right — Visual */}
            <Reveal direction="left" className="relative hidden lg:block" delay={0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl p-8 shadow-card border border-brand-border"
              >
                <div className="text-brand-primary font-display font-bold text-sm uppercase tracking-wider mb-6">Our Process</div>
                {processSteps.map((item, i) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                    className={`flex gap-4 ${i < 3 ? "mb-6 pb-6 border-b border-brand-border" : ""}`}
                  >
                    <span className="font-display font-bold text-2xl text-brand-primary/20 shrink-0 w-8">{item.step}</span>
                    <div>
                      <h4 className="font-semibold text-brand-dark text-sm mb-1">{item.title}</h4>
                      <p className="text-brand-muted text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              {/* Decorative */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl bg-brand-primary/10 -z-10"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-6 -left-6 w-24 h-24 rounded-3xl bg-brand-accent/10 -z-10"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
