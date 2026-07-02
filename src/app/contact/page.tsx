import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Seema IT Solutions — Muzaffarpur, Bihar. Call, email, or WhatsApp us for your project requirements.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Seema IT Solutions", description: "Get in touch with Seema IT Solutions — Muzaffarpur, Bihar. Call, email, or WhatsApp us for your project requirements.", url: "/contact", type: "website" },
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-dark text-white">
        <div className="container-site">
          <span className="inline-block text-brand-accent text-sm font-semibold uppercase tracking-widest mb-3">Contact</span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Let&apos;s Talk</h1>
          <p className="text-white/70 text-xl max-w-2xl">
            Have a project in mind? We&apos;d love to hear about it. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-brand-bg">
        <div className="container-site">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <h2 className="font-display font-bold text-2xl text-brand-dark mb-6">Contact Information</h2>
                <div className="flex flex-col gap-5">
                  {[
                    { icon: <MapPin size={18} />, label: "Address", value: COMPANY.address, href: "https://maps.google.com/?q=Muzaffarpur+Bihar" },
                    { icon: <Phone size={18} />, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
                    { icon: <Mail size={18} />, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                    { icon: <MessageCircle size={18} />, label: "WhatsApp", value: "+91 8340718625", href: `https://wa.me/${COMPANY.whatsapp}` },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === "Address" || item.label === "WhatsApp" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex gap-4 items-start group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-brand-muted uppercase tracking-wider mb-0.5">{item.label}</div>
                        <div className="text-brand-dark text-sm font-medium group-hover:text-brand-primary transition-colors">{item.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-brand-border">
                <div className="flex gap-3 items-center mb-2">
                  <Clock size={16} className="text-brand-primary" />
                  <span className="font-semibold text-brand-dark text-sm">Business Hours</span>
                </div>
                <div className="text-brand-muted text-sm leading-relaxed">
                  Monday – Saturday: 9:00 AM – 7:00 PM<br />
                  Sunday: Closed<br />
                  <span className="text-xs mt-2 block text-brand-primary font-medium">WhatsApp available 24/7 for urgent queries</span>
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-2xl overflow-hidden border border-brand-border h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114831.07894765376!2d85.3098!3d26.1197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844d4e2be37%3A0x1b4ba6c5ce9bdbc!2sMuzaffarpur%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Seema IT Solutions Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-brand-border p-8 md:p-10">
                <h2 className="font-display font-bold text-2xl text-brand-dark mb-2">Send Us a Message</h2>
                <p className="text-brand-muted text-sm mb-8">We typically respond within a few hours on business days.</p>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
