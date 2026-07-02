import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Seema IT Solutions.",
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms & Conditions", description: "Terms and Conditions for Seema IT Solutions.", url: "/terms", type: "website" },
};

export default function TermsPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Terms & Conditions</h1>
          <p className="text-white/60 text-sm">Last updated: June 2026</p>
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-site max-w-3xl">
          <div className="text-brand-muted leading-relaxed space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">1. Services</h2>
              <p className="text-sm">Seema IT Solutions provides web development, software development, mobile application development, digital marketing, and related IT services. All projects are governed by a separate service agreement signed prior to commencement.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">2. Intellectual Property</h2>
              <p className="text-sm">Upon full payment, clients receive ownership of the final deliverables. Seema IT Solutions retains the right to use completed work in its portfolio unless otherwise agreed in writing.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">3. Payment</h2>
              <p className="text-sm">Payment terms are outlined in each project agreement. A minimum advance is required before work begins. Seema IT Solutions reserves the right to pause work on overdue accounts.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">4. Limitation of Liability</h2>
              <p className="text-sm">Seema IT Solutions is not liable for indirect, incidental, or consequential damages arising from the use of our services or deliverables beyond the scope of the project agreement.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">5. Governing Law</h2>
              <p className="text-sm">These terms are governed by the laws of India. Any disputes will be subject to the jurisdiction of courts in Muzaffarpur, Bihar.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">6. Contact</h2>
              <p className="text-sm">For questions about these terms, email us at <a href="mailto:support@sits.com" className="text-brand-primary">support@sits.com</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
