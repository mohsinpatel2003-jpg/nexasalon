"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, Award, Users, Sparkles, Clock } from "lucide-react";

/**
 * HeroScrollytelling — Full-viewport editorial luxury hero
 *
 * Uses a responsive 12-column editorial layout pairing kinetic typography
 * with real salon bridal & nail artistry imagery.
 */
export default function HeroScrollytelling({ onBookingOpen }: { onBookingOpen: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-20"
      data-gsap="hero-section"
    >
      {/* ── Background layers ── */}
      <div
        className="absolute inset-0"
        data-gsap="hero-image"
        style={{
          background: `
            radial-gradient(ellipse at 25% 20%, rgba(183, 110, 121, 0.09) 0%, transparent 50%),
            radial-gradient(ellipse at 75% 75%, rgba(224, 191, 184, 0.14) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(253, 248, 245, 0.65) 0%, transparent 80%),
            linear-gradient(180deg, var(--color-pearl) 0%, var(--color-cream) 55%, var(--color-warm-white) 100%)
          `,
        }}
      />

      {/* Decorative ambient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[14%] right-[8%] w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(183,110,121,0.07), transparent 70%)",
          }}
          animate={{ y: [0, -18, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[18%] left-[4%] w-52 h-52 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(224,191,184,0.09), transparent 70%)",
          }}
          animate={{ y: [0, 14, 0], scale: [1, 0.96, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ── Hero Content Grid ── */}
      <div className="container-luxury relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Narrative & CTAs */}
          <div className="lg:col-span-7">
            {/* Trust Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs font-semibold tracking-wide"
              style={{
                background: "rgba(183, 110, 121, 0.1)",
                color: "var(--color-rose-gold-dark)",
                border: "1px solid rgba(183, 110, 121, 0.22)",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Star size={12} fill="currentColor" />
              4.9 GOOGLE RATED · SILVASSA&apos;S PREMIER SALON
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-bold leading-[1.08] mb-6"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-deep-slate)",
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Where{" "}
              <span className="italic" style={{ color: "var(--color-rose-gold)" }}>
                Beauty
              </span>{" "}
              Becomes
              <br />
              an Experience
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-base sm:text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
              style={{
                color: "var(--color-deep-slate-light)",
                fontFamily: "var(--font-body)",
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55 }}
            >
              Welcome to Nexa Beauty Salon — Silvassa&apos;s trusted luxury destination for
              hair transformations, bridal makeup, restorative spa rituals, and bespoke nail
              artistry.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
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
              className="flex flex-wrap gap-6 sm:gap-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              {[
                { icon: Users, value: "1,000+", label: "Happy Clients" },
                { icon: Award, value: "8+ Yrs", label: "Mastery & Care" },
                { icon: Star, value: "4.9 ★", label: "Google Rating" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3" data-gsap="stat">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(183, 110, 121, 0.1)",
                      color: "var(--color-rose-gold)",
                    }}
                  >
                    <stat.icon size={18} />
                  </div>
                  <div>
                    <div
                      className="text-xl font-bold leading-tight"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-deep-slate)",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs font-medium"
                      style={{ color: "var(--color-deep-slate-light)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Editorial Salon Showcase */}
          <motion.div
            className="lg:col-span-5 relative hidden sm:block"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Bridal Showcase Frame */}
              <div
                className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-2xl"
                style={{
                  border: "1px solid rgba(183, 110, 121, 0.25)",
                  boxShadow: "0 24px 60px rgba(44, 62, 80, 0.14)",
                }}
              >
                <Image
                  src="/images/gallery-bridal.jpg"
                  alt="Signature Bridal Transformation at Nexa Beauty Salon Silvassa"
                  fill
                  priority
                  sizes="(max-width: 1024px) 440px, 42vw"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-36"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(26, 26, 26, 0.78), transparent)",
                  }}
                />
                <div className="absolute bottom-5 left-32 sm:left-36 right-5 flex items-end justify-end text-right text-white">
                  <div>
                    <span
                      className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full mb-1.5"
                      style={{
                        background: "rgba(183, 110, 121, 0.9)",
                        color: "#FFFFFF",
                      }}
                    >
                      <Sparkles size={10} /> Real Client Look
                    </span>
                    <p
                      className="text-lg font-semibold leading-snug"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Bridal &amp; Hair Artistry
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Nail Art Detail Inset */}
              <div
                className="hidden md:block absolute -bottom-6 -left-6 w-36 h-36 rounded-2xl overflow-hidden shadow-xl"
                style={{
                  border: "3px solid #FFFBF7",
                  boxShadow: "0 16px 36px rgba(183, 110, 121, 0.22)",
                }}
              >
                <Image
                  src="/images/gallery-nails.png"
                  alt="Rose Gold Gel Nail Artistry at Nexa Salon"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>

              {/* Floating Hours Pill */}
              <div
                className="absolute -top-4 -right-3 md:right-4 glass-surface-strong rounded-2xl px-4 py-3 shadow-lg flex items-center gap-2.5"
                style={{ borderColor: "rgba(183, 110, 121, 0.25)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "rgba(183, 110, 121, 0.12)",
                    color: "var(--color-rose-gold)",
                  }}
                >
                  <Clock size={15} />
                </div>
                <div className="leading-tight">
                  <p
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: "var(--color-deep-slate)" }}
                  >
                    Open Daily
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-deep-slate-light)" }}>
                    10:00 AM – 8:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom gradient fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--color-pearl), transparent)",
        }}
      />
    </section>
  );
}
