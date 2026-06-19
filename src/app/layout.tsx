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
  metadataBase: new URL("https://sits.com"),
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
  ],
  authors: [{ name: "Seema IT Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sits.com",
    siteName: "Seema IT Solutions",
    images: [{ url: "/assets/logo.png" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
