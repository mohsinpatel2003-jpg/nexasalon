import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CalendarCheck2, IndianRupee } from "lucide-react";

export const metadata: Metadata = {
  title: "Booking, Advance Payment & Privacy Policy",
  description:
    "Booking guidelines, ₹500 advance policy, and customer privacy practices at Nexa Beauty Salon, Silvassa.",
};

export default function PrivacyPolicyPage() {
  return (
    <main
      className="min-h-screen py-16 sm:py-24 px-4"
      style={{ background: "var(--color-pearl)" }}
    >
      <div className="container-luxury max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold mb-8 no-underline hover:underline"
          style={{ color: "var(--color-rose-gold-dark)" }}
        >
          <ArrowLeft size={16} />
          Back to Nexa Beauty Salon
        </Link>

        <div className="bento-card space-y-8">
          <header>
            <span
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--color-rose-gold)" }}
            >
              Salon Policies
            </span>
            <h1
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
            >
              Booking, Advance &amp; Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: "var(--color-deep-slate-light)" }}>
              Nexa Beauty Salon · Shop 112, Premaldeep Square, Kilvani Naka, Silvassa 396230
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <CalendarCheck2 size={18} style={{ color: "var(--color-rose-gold)" }} />
              1. Appointment Reservations &amp; Rescheduling
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-deep-slate-light)" }}>
              Appointments requested online are confirmed by our reception desk via WhatsApp or
              phone call. After-hours requests placed after 9:00 PM IST are confirmed promptly
              when the desk opens at 9:00 AM IST. Please notify us at least 4 hours in advance
              on +91 89809 85506 if you need to reschedule.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IndianRupee size={18} style={{ color: "var(--color-rose-gold)" }} />
              2. ₹500 UPI Advance &amp; Adjustment Policy
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-deep-slate-light)" }}>
              Optional ₹500 UPI advance payments are adjusted in full against your final salon
              bill at checkout. If an appointment is rescheduled with at least 4 hours notice,
              your advance transfers cleanly to the new slot. For cancellation refund queries,
              please message or call our desk directly at +91 89809 85506.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <ShieldCheck size={18} style={{ color: "var(--color-rose-gold)" }} />
              3. Customer Data &amp; Privacy
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-deep-slate-light)" }}>
              Your name, mobile number, and service preference entered in our booking form are
              used solely to prepare your WhatsApp reservation message and coordinate your salon
              visit. We never sell or share client phone numbers with third-party marketers.
              Lightweight interaction counts may be stored locally in your browser or aggregated
              anonymously when analytics is enabled.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
