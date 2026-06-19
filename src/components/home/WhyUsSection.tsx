import { CheckCircle2, Zap, HeartHandshake, Clock } from "lucide-react";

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

export default function WhyUsSection() {
  return (
    <>
      {/* Stats Bar */}
      <section className="bg-brand-primary py-14">
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-4xl lg:text-5xl text-white mb-1">{stat.value}</div>
                <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Why Choose Us</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark mb-5 leading-tight">
                We Build Software.<br />You Build Your Business.
              </h2>
              <p className="text-brand-muted text-lg leading-relaxed mb-8">
                Seema IT Solutions is a focused team of developers, designers, and marketers based in Muzaffarpur, Bihar. We work with small businesses and enterprises to deliver digital products that actually solve problems — not just look good.
              </p>
              <div className="flex flex-col gap-4">
                {reasons.map((r) => (
                  <div key={r.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                      {r.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-brand-dark mb-1">{r.title}</h4>
                      <p className="text-brand-muted text-sm leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Visual */}
            <div className="relative hidden lg:block">
              <div className="bg-white rounded-3xl p-8 shadow-card border border-brand-border">
                <div className="text-brand-primary font-display font-bold text-sm uppercase tracking-wider mb-6">Our Process</div>
                {[
                  { step: "01", title: "Discovery & Planning", desc: "We understand your business, goals, and constraints before writing a single line." },
                  { step: "02", title: "Design & Architecture", desc: "System design, UI wireframes, and tech stack selection tailored to your needs." },
                  { step: "03", title: "Development & Testing", desc: "Agile sprints with regular demos, code reviews, and QA at every stage." },
                  { step: "04", title: "Deployment & Support", desc: "Production deployment with monitoring, documentation, and ongoing support." },
                ].map((item, i) => (
                  <div key={item.step} className={`flex gap-4 ${i < 3 ? "mb-6 pb-6 border-b border-brand-border" : ""}`}>
                    <span className="font-display font-bold text-2xl text-brand-primary/20 shrink-0 w-8">{item.step}</span>
                    <div>
                      <h4 className="font-semibold text-brand-dark text-sm mb-1">{item.title}</h4>
                      <p className="text-brand-muted text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Decorative */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl bg-brand-primary/10 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-3xl bg-brand-accent/10 -z-10" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
