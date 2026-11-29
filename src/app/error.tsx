"use client";

import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{ background: "var(--color-pearl)" }}
    >
      <div className="max-w-lg text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: "var(--color-rose-gold-dark)" }}
        >
          Unexpected Error
        </p>
        <h1
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
        >
          Something Went Wrong
        </h1>
        <p className="text-base mb-8" style={{ color: "var(--color-deep-slate-light)" }}>
          We encountered a temporary issue loading this view. You can try again or return to
          our homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw size={16} />
            Try Again
          </button>
          <Link href="/" className="btn-secondary no-underline">
            <Home size={16} />
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
