export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  /** Primary search phrase this page targets (used in title tag + H1 support copy) */
  keyword: string;
  shortDesc: string;
  longDesc: string;
  /** Second paragraph — adds depth for SEO and answers "why us" */
  secondaryDesc: string;
  icon: string;
  features: string[];
  faqs: ServiceFaq[];
}

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    keyword: "Web Development Company in Muzaffarpur, Bihar",
    shortDesc: "Fast, responsive, and scalable web applications built for real users.",
    longDesc:
      "Seema IT Solutions is a web development company in Muzaffarpur, Bihar, building fast, responsive, and SEO-ready websites and web applications using React, Next.js, and modern JavaScript frameworks. Whether you need a corporate website, a business portal, or a custom web application, we design every page around real user behaviour — clear navigation, fast load times, and mobile-first layouts that convert visitors into enquiries.",
    secondaryDesc:
      "Every website we build is optimised from day one: clean semantic HTML, structured data for search engines, compressed images, and server-side rendering where it improves both speed and SEO. We don't hand off a static design — we hand off a website engineered to rank and to perform.",
    icon: "Globe",
    features: ["React / Next.js", "Responsive Design", "SEO Optimized", "API Integration", "CMS Integration"],
    faqs: [
      { q: "How long does it take to build a business website?", a: "A standard 5-8 page corporate website typically takes 2-3 weeks from approved design to launch. Larger web applications with custom features take longer depending on scope." },
      { q: "Will my website be mobile-friendly and SEO-ready?", a: "Yes. Every website we deliver is fully responsive and built with on-page SEO fundamentals — proper heading structure, meta tags, sitemap, and fast load times — from the start." },
      { q: "Do you provide website maintenance after launch?", a: "Yes, we offer ongoing maintenance plans covering updates, bug fixes, hosting support, and content changes after your website goes live." },
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    keyword: "Custom Software Development Company in Bihar",
    shortDesc: "Custom desktop and enterprise software tailored to your business workflow.",
    longDesc:
      "As a custom software development company serving businesses across Bihar and India, we build desktop applications and ERP systems that automate real operations — inventory, billing, production tracking, and reporting. Unlike off-the-shelf software forced to fit your business, we design around how your team actually works.",
    secondaryDesc:
      "We've delivered manufacturing execution systems, barcode-based tracking applications, and full desktop ERP solutions built on VB.NET and SQL Server, engineered for reliability on factory floors and back-office systems alike. Every solution is built for performance — including query optimisation for large-scale data — and comes with source-level documentation, not a black box.",
    icon: "Code2",
    features: ["ERP Systems", "Desktop Applications", "Windows Forms", "Inventory & Billing", "Custom Modules"],
    faqs: [
      { q: "Can you build software that matches our existing manual process?", a: "Yes — we start by understanding your current workflow (even if it's on paper or Excel) and build software that mirrors and automates it, rather than forcing you into a generic template." },
      { q: "Do you offer ERP software for manufacturing and inventory businesses?", a: "Yes, we build ERP and inventory management systems covering stock tracking, billing, barcode scanning, and reporting for manufacturing and retail businesses." },
      { q: "Will the software work without an internet connection?", a: "Yes, our desktop applications are built to run fully offline against a local database, with optional sync features where needed." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    keyword: "Mobile App Development Company in Muzaffarpur",
    shortDesc: "Native and cross-platform apps for Android and iOS.",
    longDesc:
      "We are a mobile app development company building Android and iOS applications for businesses that want to reach customers directly on their phones. From concept to Play Store / App Store launch, we handle UI/UX design, development, backend API integration, and testing.",
    secondaryDesc:
      "Our apps are built with performance and real-world usage in mind — offline support where relevant, clean UI patterns users already understand, and integration with your existing backend or payment systems. We support both native development and cross-platform frameworks depending on your budget and timeline.",
    icon: "Smartphone",
    features: ["Android Development", "iOS Development", "Cross-Platform", "UI/UX Design", "API Integration"],
    faqs: [
      { q: "Should I build a native app or a cross-platform app?", a: "For most small-to-mid businesses, cross-platform development (one codebase for Android and iOS) is faster and more cost-effective. We recommend native development only when the app needs deep hardware integration or maximum performance." },
      { q: "How much does mobile app development cost?", a: "Cost depends on features and complexity. A simple business or service app typically costs less than a marketplace or app with real-time features like chat or live tracking. We provide a fixed quote after understanding your requirements." },
      { q: "Do you help publish the app to the Play Store and App Store?", a: "Yes, we handle the full submission process for both Google Play and the Apple App Store, including store listing optimisation." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    keyword: "Digital Marketing Company in Muzaffarpur, Bihar",
    shortDesc: "SEO, SMO, and PPC campaigns that bring real traffic and leads.",
    longDesc:
      "As a digital marketing company based in Muzaffarpur, Bihar, we help local and national businesses get found online — through search engine optimisation, social media marketing, and paid advertising campaigns designed to bring qualified leads, not just traffic.",
    secondaryDesc:
      "We treat SEO as an ongoing technical and content discipline, not a one-time setup — proper on-page structure, structured data, local business listings, and content that actually answers what your customers are searching for. Every campaign comes with transparent, measurable reporting so you can see exactly what's working.",
    icon: "TrendingUp",
    features: ["Search Engine Optimization", "Social Media Marketing", "PPC / Google Ads", "Content Strategy", "Analytics & Reporting"],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Meaningful organic ranking improvements typically take 3-6 months, depending on competition and your site's current age and authority. Paid campaigns (Google Ads) can drive traffic immediately while SEO builds." },
      { q: "Do you handle Google Business Profile optimisation for local search?", a: "Yes — for local businesses, optimising your Google Business Profile is often the single highest-impact step for appearing in local search and Maps results." },
      { q: "Can you manage our social media accounts?", a: "Yes, we offer content planning, design, and posting management for platforms like Instagram, Facebook, and LinkedIn as part of our digital marketing packages." },
    ],
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    keyword: "Graphic Design & Branding Services in Bihar",
    shortDesc: "Visual identity, branding, and design assets that make you stand out.",
    longDesc:
      "From logo design to complete brand identity packages, our graphic design team creates visuals that communicate your brand's value clearly and consistently — across your website, marketing materials, and social media.",
    secondaryDesc:
      "We design with purpose: every logo, colour palette, and layout decision is made to support how and where your brand will actually be used, from a business card to a hoarding to a mobile app icon. You receive organised, ready-to-use source files, not just flattened images.",
    icon: "Palette",
    features: ["Logo & Branding", "UI/UX Design", "Marketing Collateral", "Social Media Creatives", "Print Design"],
    faqs: [
      { q: "What's included in a logo design package?", a: "Typically a primary logo, alternate/icon versions, a basic brand colour and font guideline, and source files in editable and print-ready formats." },
      { q: "Do you design for both digital and print?", a: "Yes, we design for websites and apps as well as print materials like brochures, business cards, and banners." },
      { q: "How many revisions are included?", a: "This depends on the package agreed at the start of the project — we always confirm revision rounds upfront so there's no ambiguity." },
    ],
  },
  {
    slug: "domain-web-hosting",
    title: "Domain & Web Hosting",
    keyword: "Domain Registration & Web Hosting Services India",
    shortDesc: "Reliable hosting and domain registration with zero hidden costs.",
    longDesc:
      "We provide domain registration and web hosting services with a strong uptime track record, fast loading speeds, and dedicated support — so your website stays online and fast without you needing to manage server infrastructure yourself.",
    secondaryDesc:
      "We help you choose the right hosting tier for your actual traffic (shared, VPS, or cloud) instead of overselling you resources you don't need, and we handle SSL setup, email hosting, and DNS configuration as part of the package.",
    icon: "Server",
    features: ["Domain Registration", "Shared & VPS Hosting", "SSL Certificates", "Email Hosting", "24/7 Support"],
    faqs: [
      { q: "Do you provide free SSL certificates?", a: "Yes, SSL certificate setup is included with our hosting packages to keep your website secure and trusted by browsers." },
      { q: "Can you migrate my existing website to new hosting?", a: "Yes, we handle full website and email migration to new hosting with minimal to zero downtime." },
      { q: "Do you offer business email hosting on my own domain?", a: "Yes, we set up professional email addresses on your own domain (e.g. you@yourbusiness.com) as part of our hosting services." },
    ],
  },
  {
    slug: "bulk-sms",
    title: "Bulk SMS Services",
    keyword: "Bulk SMS Service Provider in Bihar",
    shortDesc: "Reach thousands of customers instantly with targeted SMS campaigns.",
    longDesc:
      "Our bulk SMS platform enables businesses to send promotional, transactional, and OTP messages at scale with high delivery rates, DLT-compliant templates, and real-time delivery reporting.",
    secondaryDesc:
      "Whether you need to notify customers about an order, run a promotional campaign, or send OTPs for verification, we set up the templates, sender IDs, and DLT registration required to keep your messages compliant and deliverable.",
    icon: "MessageSquare",
    features: ["Promotional SMS", "Transactional SMS", "OTP Services", "Delivery Reports", "API Access"],
    faqs: [
      { q: "What is DLT registration and do I need it?", a: "DLT (Distributed Ledger Technology) registration is a TRAI requirement for sending commercial SMS in India. We handle the registration and template approval process for you." },
      { q: "Can bulk SMS be integrated into my existing software?", a: "Yes, we provide API access so bulk SMS can be triggered directly from your website, app, or ERP system — for example, sending order confirmations automatically." },
      { q: "What's the difference between promotional and transactional SMS?", a: "Promotional SMS is for marketing (and can only be sent during permitted hours to non-DND numbers), while transactional SMS covers order updates, OTPs, and alerts and can reach all numbers, any time." },
    ],
  },
  {
    slug: "payment-gateway",
    title: "Payment Gateway Integration",
    keyword: "Payment Gateway Integration Services",
    shortDesc: "Secure and seamless payment integration for your web and mobile apps.",
    longDesc:
      "We integrate trusted payment gateways — Razorpay, Paytm, PhonePe, Stripe, and UPI — into your website, app, or ERP system for smooth, secure transactions with minimal drop-off at checkout.",
    secondaryDesc:
      "Integration is built with proper error handling, webhook-based payment verification, and PCI-compliant practices so you're not left guessing whether a payment actually succeeded — a common source of lost sales in poorly built checkouts.",
    icon: "CreditCard",
    features: ["Razorpay", "Paytm / PhonePe", "Stripe", "UPI Integration", "Secure & PCI Compliant"],
    faqs: [
      { q: "Which payment gateways do you support?", a: "We regularly integrate Razorpay, Paytm, PhonePe, Stripe, and direct UPI payments, and can work with other providers on request." },
      { q: "Is the integration secure for storing customer payment data?", a: "We follow PCI-DSS-aligned practices and never store raw card data on your servers — sensitive payment details are handled directly by the gateway provider." },
      { q: "Can you add payment gateway support to my existing website?", a: "Yes, we can integrate payment gateways into an existing website or application without needing to rebuild it from scratch." },
    ],
  },
  {
    slug: "gst-filing",
    title: "GST Filing",
    keyword: "GST Registration & Filing Services in Bihar",
    shortDesc: "Hassle-free GST registration, filing, and compliance support.",
    longDesc:
      "We help businesses stay GST compliant with timely monthly and quarterly filings, GST registration support, and reconciliation services handled by our experienced team — so you avoid penalties and last-minute filing stress.",
    secondaryDesc:
      "Beyond filing, we help set up proper e-invoicing workflows and reconcile GSTR data against your books, catching mismatches before they become notices from the department.",
    icon: "FileText",
    features: ["GST Registration", "Monthly / Quarterly Filing", "GSTR Reconciliation", "E-Invoice Setup", "Compliance Advisory"],
    faqs: [
      { q: "Who needs to register for GST?", a: "Businesses with annual turnover above the applicable threshold (which varies by state and business type) are required to register for GST. We can assess your specific situation." },
      { q: "What happens if I miss a GST filing deadline?", a: "Late filing attracts interest and late fees, and can affect your GST compliance rating. We recommend setting up a regular filing schedule with us to avoid this entirely." },
      { q: "Can you handle GST for a business outside Bihar?", a: "Yes, GST filing and registration support is handled entirely online, so we can assist businesses anywhere in India." },
    ],
  },
];
