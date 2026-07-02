import type { Metadata } from "next";
import { Target, Eye, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Seema IT Solutions — a professional IT company based in Muzaffarpur, Bihar, delivering web, software, and digital services since 2026.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Seema IT Solutions", description: "Learn about Seema IT Solutions — a professional IT company based in Muzaffarpur, Bihar, delivering web, software, and digital services since 2026.", url: "/about", type: "website" },
};

const milestones = [
  { year: "2025", title: "ERP Software Delivered", desc: "Completed a full desktop-based ERP solution for an SME client covering inventory, invoicing, and reporting." },
  { year: "2026", title: "Company Founded", desc: "Seema IT Solutions officially established in Muzaffarpur, Bihar with a focus on quality software delivery." },
  { year: "2026", title: "Inventory Application", desc: "Developed and delivered a desktop inventory management application for a retail business client." },
  { year: "2026", title: "Krishva International (Soon)", desc: "React-based international business website for a global export client — launching shortly." },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">About Us</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Who We Are</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            A focused team of developers, designers, and strategists building digital products that actually solve business problems.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display font-bold text-3xl text-brand-dark mb-5">Our Story</h2>
              <div className="flex flex-col gap-4 text-brand-muted leading-relaxed">
                <p>
                  Seema IT Solutions was founded in 2026 in Muzaffarpur, Bihar with a straightforward goal — to provide businesses of all sizes with access to quality digital services without the complexity or inflated costs that often come with larger agencies.
                </p>
                <p>
                  We started by delivering a comprehensive desktop ERP solution for a small-to-medium enterprise, helping them automate inventory, invoicing, and reporting workflows that were previously managed manually. That project set the tone for how we approach every engagement: understand the real problem, build the right solution, and stay accountable.
                </p>
                <p>
                  Today we offer a full spectrum of IT services — from web development and custom software to digital marketing and GST compliance — serving clients across Bihar and beyond.
                </p>
              </div>
            </div>

            {/* Mission / Vision cards */}
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: <Target size={22} />,
                  title: "Our Mission",
                  desc: "To deliver production-grade digital solutions that are reliable, scalable, and tailored to each client's real business needs — not just what looks good on a proposal.",
                },
                {
                  icon: <Eye size={22} />,
                  title: "Our Vision",
                  desc: "To become the most trusted IT partner for small and medium businesses across Bihar, known for quality, transparency, and long-term relationships.",
                },
                {
                  icon: <Users size={22} />,
                  title: "Our Team",
                  desc: "A growing team of up to 50 skilled professionals — developers, designers, digital marketers, and support staff — working collaboratively under one roof.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-brand-bg rounded-2xl p-6 border border-brand-border flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-brand-dark mb-1">{item.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Journey</span>
            <h2 className="font-display font-bold text-3xl text-brand-dark">Our Milestones</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
                    {m.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-brand-border mt-3" />}
                </div>
                <div className="pb-8 last:pb-0">
                  <h3 className="font-display font-semibold text-brand-dark mb-1">{m.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
