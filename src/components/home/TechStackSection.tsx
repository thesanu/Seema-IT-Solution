"use client";

import { useState } from "react";

const categories = [
  {
    label: "Frontend",
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    label: "Backend",
    techs: ["Node.js", "PHP", "Python", "C# / .NET", "Express.js", "REST APIs"],
  },
  {
    label: "Database",
    techs: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "SQL Server", "MariaDB"],
  },
  {
    label: "Mobile",
    techs: ["Android (Java/Kotlin)", "iOS (Swift)", "React Native", "Flutter"],
  },
  {
    label: "Payment",
    techs: ["Razorpay", "Paytm", "PhonePe", "Stripe", "PayPal", "UPI"],
  },
  {
    label: "Design",
    techs: ["Figma", "Adobe Illustrator", "Photoshop", "Canva", "CorelDRAW"],
  },
];

export default function TechStackSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-pad bg-brand-bg">
      <div className="container-site">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Tech Stack</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-4">
            Technologies We Work With
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto">
            We use the right tool for the job — not the trendy one. Our stack is chosen for reliability, performance, and long-term maintainability.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                i === active
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20"
                  : "bg-white text-brand-muted border border-brand-border hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {categories[active].techs.map((tech) => (
            <div
              key={tech}
              className="bg-white border border-brand-border text-brand-dark font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm hover:border-brand-primary hover:text-brand-primary hover:shadow-card transition-all cursor-default"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
