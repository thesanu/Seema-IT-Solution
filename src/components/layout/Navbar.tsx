"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/lib/constants";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Products", href: "/products" },
  { label: "Clients", href: "/clients" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);
 
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-nav" : "bg-white/95 backdrop-blur-sm"
          }`}
      >
        <div className="container-site">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1 shrink-0">
              <div className="w-12 h-12 md:w-14 md:h-14 relative rounded-lg overflow-hidden flex items-center justify-center">
                <Image
                  src="/assets/logo.png"
                  alt={COMPANY.name}
                  width={70}
                  height={70}
                  className="object-contain scale-[1.6]"
                  priority
                />
              </div>

              <div className="hidden sm:block leading-none">
                <span className="font-display font-bold text-brand-dark text-lg block leading-none">
                  Seema
                </span>
                <span className="text-brand-primary text-sm font-medium block leading-none -mt-0.5">
                  IT Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <li key={link.label} ref={dropdownRef} className="relative">
                    <button
                      onClick={() => setServicesOpen((v) => !v)}
                      className="flex items-center gap-1 px-4 py-2 rounded-lg text-brand-dark hover:text-brand-primary hover:bg-brand-light font-medium text-sm transition-colors"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {servicesOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-card-hover border border-brand-border overflow-hidden z-50">
                        <div className="py-2">
                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-dark hover:bg-brand-light hover:text-brand-primary transition-colors"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="px-4 py-2 rounded-lg text-brand-dark hover:text-brand-primary hover:bg-brand-light font-medium text-sm transition-colors block"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden md:inline-flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-dark transition-colors shadow-sm"
              >
                Get a Quote
              </Link>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden p-2 rounded-xl text-brand-dark hover:bg-brand-light transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white overflow-y-auto pt-20">
          <div className="container-site py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-brand-dark font-semibold text-base hover:bg-brand-light hover:text-brand-primary transition-colors"
                >
                  {link.label}
                </Link>
                {link.hasDropdown && (
                  <div className="ml-4 mt-1 flex flex-col gap-0.5">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-2 rounded-lg text-brand-muted text-sm hover:text-brand-primary hover:bg-brand-light transition-colors"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-brand-border">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex justify-center bg-brand-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
