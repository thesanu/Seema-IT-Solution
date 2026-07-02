import type { Metadata } from "next";
import { MapPin, Clock, Briefcase } from "lucide-react";
import { JOBS } from "@/data/careers";
import CareerForm from "@/components/career/CareerForm";

export const metadata: Metadata = {
  title: "Career",
  description: "Join the Seema IT Solutions team — explore open positions in web development, software engineering, and digital marketing.",
  alternates: { canonical: "/career" },
  openGraph: { title: "Careers at Seema IT Solutions", description: "Join the Seema IT Solutions team — explore open positions in web development, software engineering, and digital marketing.", url: "/career", type: "website" },
};

export default function CareerPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Career</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Join Our Team</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            We&apos;re building something real. If you&apos;re passionate about technology and want to work on meaningful projects — let&apos;s talk.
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
                Don&apos;t see your role? Send your resume and we&apos;ll reach out if something fits.
              </p>
            </div>

            <CareerForm />
          </div>
        </div>
      </section>
    </>
  );
}
