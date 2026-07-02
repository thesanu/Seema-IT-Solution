import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { SERVICES } from "@/data/services";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Clients", href: "/clients" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="container-site py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl mb-1">Ready to build something great?</h3>
            <p className="text-white/60 text-sm">Let&apos;s talk about your project — no commitment, just clarity.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/contact"
              className="bg-brand-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-accent transition-colors"
            >
              Start a Project
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-site py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                <Image src="/assets/logo.png" alt={COMPANY.name} width={56} height={56} className="object-contain scale-[1.5]" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-base block leading-none">Seema</span>
                <span className="text-brand-accent text-xs font-medium">IT Solutions</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Engineering digital solutions that help businesses scale — from custom software to full-stack web applications.
            </p>
            <div className="flex gap-3">
              {[
                { href: COMPANY.social.facebook, label: "FB" },
                { href: COMPANY.social.instagram, label: "IG" },
                { href: COMPANY.social.linkedin, label: "LI" },
                { href: COMPANY.social.youtube, label: "YT" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-brand-primary hover:text-white transition-colors text-xs font-bold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/60 hover:text-white text-sm transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-brand-accent shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm leading-relaxed">{COMPANY.address}</span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone}`} className="flex gap-3 items-center text-white/60 hover:text-white text-sm transition-colors">
                  <Phone size={16} className="text-brand-accent shrink-0" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex gap-3 items-center text-white/60 hover:text-white text-sm transition-colors">
                  <Mail size={16} className="text-brand-accent shrink-0" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 items-center text-white/60 hover:text-white text-sm transition-colors"
                >
                  <MessageCircle size={16} className="text-brand-accent shrink-0" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Seema IT Solutions. All rights reserved.</p>
          {/* <p>Built with ❤️ in Muzaffarpur, Bihar</p> */}
        </div>
      </div>
    </footer>
  );
}
