import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Seema IT Solutions.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title: "Privacy Policy", description: "Privacy Policy for Seema IT Solutions.", url: "/privacy-policy", type: "website" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: June 2026</p>
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-site max-w-3xl">
          <div className="prose prose-sm max-w-none text-brand-muted leading-relaxed space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">1. Information We Collect</h2>
              <p>When you contact us through our website forms, we collect your name, email address, phone number, and the content of your message. We do not collect any sensitive personal data.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">2. How We Use Your Information</h2>
              <p>Information you submit is used solely to respond to your inquiry or service request. We do not sell, share, or rent your personal information to third parties.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">3. Data Security</h2>
              <p>We take appropriate measures to protect your data. However, no transmission over the internet is 100% secure. We encourage you not to share sensitive financial or personal information over email.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">4. Cookies</h2>
              <p>Our website may use basic session cookies to improve your browsing experience. We do not use tracking or advertising cookies.</p>
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-dark mb-2">5. Contact</h2>
              <p>For privacy-related questions, contact us at <a href="mailto:support@sits.com" className="text-brand-primary">support@sits.com</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
