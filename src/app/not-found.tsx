import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{ background: "var(--color-pearl)" }}
    >
      <div className="max-w-lg text-center">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{
            background: "rgba(183, 110, 121, 0.1)",
            color: "var(--color-rose-gold)",
          }}
        >
          <Sparkles size={26} />
        </div>
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
          style={{ color: "var(--color-rose-gold-dark)" }}
        >
          404 · Page Not Found
        </p>
        <h1
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
        >
          This Page Could Not Be Found
        </h1>
        <p className="text-base mb-8" style={{ color: "var(--color-deep-slate-light)" }}>
          The page you are looking for may have moved. Explore our salon services, portfolio,
          and appointment booking back on the homepage.
        </p>
        <Link href="/" className="btn-primary inline-flex items-center gap-2 no-underline">
          <ArrowLeft size={16} />
          Back to Nexa Salon
        </Link>
      </div>
    </main>
  );
}
