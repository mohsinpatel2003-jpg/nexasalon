"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Award, Users } from "lucide-react";

/**
 * HeroScrollytelling — Full-viewport hero with parallax capabilities
 * 
 * Uses GSAP data attributes for ScrollTrigger integration.
 * The gradient mesh background creates depth without images.
 * Kinetic typography with Playfair Display for luxury feel.
 * 
 * Buttons use standard <button> with CSS hover effects for reliable click handling.
 */

export default function HeroScrollytelling({ onBookingOpen }: { onBookingOpen: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-gsap="hero-section"
    >
      {/* ── Background layers ── */}
      <div
        className="absolute inset-0"
        data-gsap="hero-image"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(183, 110, 121, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(224, 191, 184, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(253, 248, 245, 0.6) 0%, transparent 80%),
            linear-gradient(180deg, var(--color-pearl) 0%, var(--color-cream) 50%, var(--color-warm-white) 100%)
          `,
        }}
      />

      {/* Decorative floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[15%] right-[10%] w-64 h-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(183,110,121,0.06), transparent 70%)",
          }}
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[5%] w-48 h-48 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(224,191,184,0.08), transparent 70%)",
          }}
          animate={{ y: [0, 15, 0], scale: [1, 0.95, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[40%] left-[30%] w-32 h-32 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(183,110,121,0.04), transparent 70%)",
          }}
          animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ── Hero Content ── */}
      <div className="container-luxury relative z-10 py-32 lg:py-0" data-gsap="hero-content">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs font-semibold tracking-wide"
            style={{
              background: "rgba(183, 110, 121, 0.08)",
              color: "var(--color-rose-gold)",
              border: "1px solid rgba(183, 110, 121, 0.15)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Star size={12} fill="currentColor" />
            GOOGLE TOP RATED FOR THE BEST SALON
          </motion.div>

          {/* Main Heading — Kinetic Typography */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-deep-slate)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Where{" "}
            <span
              className="italic"
              style={{ color: "var(--color-rose-gold)" }}
            >
              Beauty
            </span>{" "}
            Becomes
            <br />
            an Experience
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
            style={{
              color: "var(--color-deep-slate-light)",
              fontFamily: "var(--font-body)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Welcome to Nexa Beauty Salon. The region&apos;s most exclusive luxury salon. Premium hair transformations,
            bridal spa rituals, and bespoke beauty experiences — crafted with artistry,
            delivered with care.
          </motion.p>

          {/* CTA Buttons — Using standard buttons for reliable click handling */}
          <motion.div
            className="flex flex-wrap gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            <button
              id="hero-book-btn"
              className="btn-primary text-base px-8 py-4"
              onClick={onBookingOpen}
              type="button"
            >
              Book Your Glow-Up
              <ArrowRight size={18} />
            </button>

            <button
              className="btn-secondary text-base px-8 py-4"
              onClick={() => {
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
              }}
              type="button"
            >
              Explore Services
            </button>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            className="flex flex-wrap gap-8 md:gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {[
              { icon: Users, value: "1000+", label: "Happy Clients" },
              { icon: Award, value: "8+", label: "Years of Excellence" },
              { icon: Star, value: "4.9", label: "Google Rating" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3" data-gsap="stat">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(183, 110, 121, 0.08)",
                    color: "var(--color-rose-gold)",
                  }}
                >
                  <stat.icon size={18} />
                </div>
                <div>
                  <div
                    className="text-xl font-bold"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-deep-slate)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--color-deep-slate-light)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Bottom gradient fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to top, var(--color-pearl), transparent)",
        }}
      />
    </section>
  );
}
