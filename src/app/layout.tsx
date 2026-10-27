import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/syne/400.css";
import "@fontsource/syne/500.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sits.com"),
  title: {
    default: "Seema IT Solutions | Web, Software & Mobile App Development — Muzaffarpur",
    template: "%s | Seema IT Solutions",
  },
  description:
    "Seema IT Solutions is a professional IT company in Muzaffarpur, Bihar offering web development, custom software, mobile apps, digital marketing, GST filing, and domain hosting.",
  keywords: [
    "IT company Muzaffarpur",
    "web development Bihar",
    "software development Muzaffarpur",
    "mobile app development Bihar",
    "digital marketing Muzaffarpur",
    "GST filing Bihar",
    "Seema IT Solutions",
    "ERP software development India",
    "custom software company Bihar",
  ],
  authors: [{ name: "Seema IT Solutions" }],
  creator: "Seema IT Solutions",
  publisher: "Seema IT Solutions",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Seema IT Solutions",
    title: "Seema IT Solutions | Web, Software & Mobile App Development",
    description:
      "Professional IT company in Muzaffarpur, Bihar — web development, custom software, ERP systems, mobile apps, and digital marketing.",
    images: [{ url: "/assets/logo.png", width: 1024, height: 1024, alt: "Seema IT Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seema IT Solutions | Web, Software & Mobile App Development",
    description:
      "Professional IT company in Muzaffarpur, Bihar — web development, custom software, ERP systems, mobile apps, and digital marketing.",
    images: ["/assets/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
  verification: {
    // Paste the content value from Google Search Console -> Settings -> Ownership verification -> HTML tag method
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://sits.com/#organization",
  name: "Seema IT Solutions",
  alternateName: "SITS",
  url: "https://sits.com",
  logo: "https://sits.com/assets/logo.png",
  image: "https://sits.com/assets/logo.png",
  description:
    "Professional IT company in Muzaffarpur, Bihar offering web development, custom software, mobile apps, digital marketing, GST filing, and domain hosting.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nawal Kishor Nagar Khabra",
    addressLocality: "Muzaffarpur",
    addressRegion: "Bihar",
    postalCode: "843113",
    addressCountry: "IN",
  },
  telephone: "+91-8340718625",
  email: "theashutoshsanu@gmail.com",
  priceRange: "$$",
  sameAs: [],
  areaServed: "IN",
  founder: {
    "@type": "Person",
    name: "Ashutosh",
  },
  foundingDate: "2026",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://sits.com/#website",
  url: "https://sits.com",
  name: "Seema IT Solutions",
  publisher: { "@id": "https://sits.com/#organization" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
