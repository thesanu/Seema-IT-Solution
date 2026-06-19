export interface Product {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  type: "Desktop" | "Web" | "Mobile";
  status: "Live" | "In Development" | "Coming Soon";
  tech: string[];
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "desktop-erp-solution",
    title: "Desktop ERP Solution",
    shortDesc: "End-to-end business workflow management for SMEs — inventory, invoicing, and reporting.",
    longDesc: "A comprehensive desktop-based ERP system built with Windows Forms for small and medium enterprises. Covers the full business workflow including inventory management, GST invoicing, purchase orders, and detailed reporting — all running offline.",
    type: "Desktop",
    status: "Live",
    tech: ["Windows Forms", ".NET", "SQL Server"],
    features: ["Inventory Management", "GST Invoicing", "Purchase Orders", "Sales Reports", "Multi-user Support", "Offline Ready"],
  },
  {
    slug: "desktop-inventory-application",
    title: "Desktop Inventory Application",
    shortDesc: "Lightweight inventory tracking app for retail and small businesses.",
    longDesc: "A focused inventory management desktop application designed for retail shops and small businesses. Track stock levels, manage suppliers, generate reorder alerts, and maintain purchase history — all without needing internet connectivity.",
    type: "Desktop",
    status: "Live",
    tech: ["Windows Forms", ".NET", "SQLite"],
    features: ["Stock Tracking", "Supplier Management", "Reorder Alerts", "Purchase History", "Barcode Support", "Offline First"],
  },
  {
    slug: "krishva-international",
    title: "Krishva International",
    shortDesc: "A professional web presence for international buyers — product showcase and export inquiry platform.",
    longDesc: "A modern, fully responsive business website built with React for Krishva International. Features a product catalogue, export capabilities overview, and a direct inquiry form for international buyers. Designed to establish a strong online presence and generate qualified leads from global markets.",
    type: "Web",
    status: "In Development",
    tech: ["React", "Next.js", "Tailwind CSS"],
    features: ["Product Showcase", "Export Capabilities", "Inquiry Form", "Multilingual Ready", "SEO Optimized", "Mobile Responsive"],
  },
];
