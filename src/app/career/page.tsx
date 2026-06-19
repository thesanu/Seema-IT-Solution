import type { Metadata } from "next";
import { MapPin, Clock, Briefcase } from "lucide-react";
import { JOBS } from "@/data/careers";

export const metadata: Metadata = {
  title: "Career",
  description: "Join the Seema IT Solutions team — explore open positions in web development, software engineering, and digital marketing.",
};

export default function CareerPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Career</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Join Our Team</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            We're building something real. If you're passionate about technology and want to work on meaningful projects — let's talk.
          </p>
        </div>
      </section>

      {/* Open Roles */}
      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="text-center mb-14">
            <span className="inline-block text-brand-primary text-sm font-semibold uppercase tracking-widest mb-3">Open Positions</span>
            <h2 className="font-display font-bold text-3xl text-brand-dark">Current Openings</h2>
          </div>

          <div className="flex flex-col gap-5 max-w-3xl mx-auto mb-20">
            {JOBS.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl border border-brand-border p-7 hover:border-brand-primary/40 hover:shadow-card transition-all">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-brand-dark text-xl mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-brand-muted">
                      <span className="flex items-center gap-1.5"><Briefcase size={13} /> {job.type}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={13} /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock size={13} /> {job.experience}</span>
                    </div>
                  </div>
                  <span className="bg-brand-primary/10 text-brand-primary text-xs font-semibold px-3 py-1.5 rounded-lg shrink-0">
                    {job.type}
                  </span>
                </div>

                <p className="text-brand-muted text-sm leading-relaxed mb-4">{job.description}</p>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="text-xs font-medium bg-brand-bg border border-brand-border text-brand-dark px-3 py-1 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CV Form */}
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-brand-border p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="font-display font-bold text-2xl text-brand-dark mb-2">Send Your CV</h2>
              <p className="text-brand-muted text-sm">
                Don't see your role? Send your resume and we'll reach out if something fits.
              </p>
            </div>

            <form className="flex flex-col gap-5" action="mailto:support@sits.com" method="get" encType="text/plain">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-colors bg-brand-bg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-colors bg-brand-bg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-colors bg-brand-bg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Position Applying For</label>
                <select
                  name="position"
                  className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-colors bg-brand-bg"
                >
                  <option value="">Select a position</option>
                  {JOBS.map((job) => (
                    <option key={job.id} value={job.title}>{job.title}</option>
                  ))}
                  <option value="Other">Other / General Application</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Cover Note</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about yourself, your experience, and why you want to join Seema IT Solutions..."
                  className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-colors resize-none bg-brand-bg"
                />
              </div>
              <p className="text-brand-muted text-xs">
                Please email your CV directly to{" "}
                <a href="mailto:support@sits.com" className="text-brand-primary font-medium">support@sits.com</a>{" "}
                with the subject line: <strong>Application — [Your Role]</strong>
              </p>
              <button
                type="submit"
                className="bg-brand-primary text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors w-full"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
