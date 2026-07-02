import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="text-center px-6">
        <div className="font-display font-bold text-[120px] leading-none text-brand-primary/10 mb-4 select-none">
          404
        </div>
        <h1 className="font-display font-bold text-3xl text-brand-dark mb-3">Page Not Found</h1>
        <p className="text-brand-muted text-lg max-w-sm mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-brand-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-brand-dark transition-colors"
        >
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
