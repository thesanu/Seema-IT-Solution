"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/Reveal";

const categories = [
  { label: "Frontend", techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"] },
  { label: "Backend", techs: ["Node.js", "PHP", "Python", "C# / .NET", "Express.js", "REST APIs"] },
  { label: "Database", techs: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "SQL Server", "MariaDB"] },
  { label: "Mobile", techs: ["Android (Java/Kotlin)", "iOS (Swift)", "React Native", "Flutter"] },
  { label: "Payment", techs: ["Razorpay", "Paytm", "PhonePe", "Stripe", "PayPal", "UPI"] },
  { label: "Design", techs: ["Figma", "Adobe Illustrator", "Photoshop", "Canva", "CorelDRAW"] },
];

export default function TechStackSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-pad bg-brand-bg overflow-hidden">
      <div className="container-site">
        <Reveal className="text-center mb-14">
          <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Tech Stack</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-4">
            Technologies We Work With
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto">
            We use the right tool for the job — not the trendy one. Our stack is chosen for reliability, performance, and long-term maintainability.
          </p>
        </Reveal>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActive(i)}
              className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                i === active
                  ? "text-white"
                  : "bg-white text-brand-muted border border-brand-border hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="tech-tab-bg"
                  className="absolute inset-0 bg-brand-primary rounded-xl shadow-md shadow-brand-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Tech pills */}
        <div className="max-w-2xl mx-auto min-h-[120px]">
          <AnimatePresence mode="wait">
            <RevealStagger
              key={active}
              className="flex flex-wrap justify-center gap-3"
              stagger={0.04}
              once={false}
              amount={0}
            >
              {categories[active].techs.map((tech) => (
                <RevealItem key={tech} direction="up">
                  <motion.div
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="bg-white border border-brand-border text-brand-dark font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm hover:border-brand-primary hover:text-brand-primary hover:shadow-card transition-colors cursor-default"
                  >
                    {tech}
                  </motion.div>
                </RevealItem>
              ))}
            </RevealStagger>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
