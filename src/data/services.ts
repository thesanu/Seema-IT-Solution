export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDesc: "Fast, responsive, and scalable web applications built for real users.",
    longDesc: "We design and develop modern web applications using React, Next.js, and other cutting-edge frameworks. Every project is built with performance, SEO, and user experience at its core.",
    icon: "Globe",
    features: ["React / Next.js", "Responsive Design", "SEO Optimized", "API Integration", "CMS Integration"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    shortDesc: "Custom desktop and enterprise software tailored to your business workflow.",
    longDesc: "From Windows desktop applications to full ERP systems, we build robust software that automates your business operations and scales with your growth.",
    icon: "Code2",
    features: ["ERP Systems", "Desktop Applications", "Windows Forms", "Inventory & Billing", "Custom Modules"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc: "Native and cross-platform apps for Android and iOS.",
    longDesc: "We build high-performance mobile applications for Android and iOS that deliver seamless user experiences and integrate smoothly with your backend systems.",
    icon: "Smartphone",
    features: ["Android Development", "iOS Development", "Cross-Platform", "UI/UX Design", "API Integration"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDesc: "SEO, SMO, and PPC campaigns that bring real traffic and leads.",
    longDesc: "Our digital marketing team helps your business grow online through targeted SEO strategies, social media marketing, and paid advertising campaigns.",
    icon: "TrendingUp",
    features: ["Search Engine Optimization", "Social Media Marketing", "PPC / Google Ads", "Content Strategy", "Analytics & Reporting"],
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    shortDesc: "Visual identity, branding, and design assets that make you stand out.",
    longDesc: "From logo design to complete brand identity packages, our design team creates visuals that communicate your brand's value and personality.",
    icon: "Palette",
    features: ["Logo & Branding", "UI/UX Design", "Marketing Collateral", "Social Media Creatives", "Print Design"],
  },
  {
    slug: "domain-web-hosting",
    title: "Domain & Web Hosting",
    shortDesc: "Reliable hosting and domain registration with zero hidden costs.",
    longDesc: "We provide domain registration and web hosting services with 99.9% uptime guarantee, fast loading speeds, and dedicated support for your online presence.",
    icon: "Server",
    features: ["Domain Registration", "Shared & VPS Hosting", "SSL Certificates", "Email Hosting", "24/7 Support"],
  },
  {
    slug: "bulk-sms",
    title: "Bulk SMS Services",
    shortDesc: "Reach thousands of customers instantly with targeted SMS campaigns.",
    longDesc: "Our bulk SMS platform enables businesses to send promotional, transactional, and OTP messages at scale with high delivery rates and real-time reporting.",
    icon: "MessageSquare",
    features: ["Promotional SMS", "Transactional SMS", "OTP Services", "Delivery Reports", "API Access"],
  },
  {
    slug: "payment-gateway",
    title: "Payment Gateway Integration",
    shortDesc: "Secure and seamless payment integration for your web and mobile apps.",
    longDesc: "We integrate trusted payment gateways like Razorpay, Paytm, PhonePe, and Stripe into your application for smooth and secure transactions.",
    icon: "CreditCard",
    features: ["Razorpay", "Paytm / PhonePe", "Stripe", "UPI Integration", "Secure & PCI Compliant"],
  },
  {
    slug: "gst-filing",
    title: "GST Filing",
    shortDesc: "Hassle-free GST registration, filing, and compliance support.",
    longDesc: "We help businesses stay GST compliant with timely filings, GST registration support, and reconciliation services handled by our experienced team.",
    icon: "FileText",
    features: ["GST Registration", "Monthly / Quarterly Filing", "GSTR Reconciliation", "E-Invoice Setup", "Compliance Advisory"],
  },
];
