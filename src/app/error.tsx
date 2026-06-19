"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="text-center px-6">
        <h1 className="font-display font-bold text-3xl text-brand-dark mb-3">Something went wrong</h1>
        <p className="text-brand-muted mb-8 max-w-sm mx-auto">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={reset}
            className="bg-brand-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-brand-dark transition-colors text-sm"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="border border-brand-border text-brand-dark px-6 py-3 rounded-xl font-semibold hover:border-brand-primary hover:text-brand-primary transition-colors text-sm"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
