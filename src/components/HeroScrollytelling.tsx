"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star, Award, Users, Sparkles, Clock, Leaf } from "lucide-react";

/**
 * HeroScrollytelling — Full-viewport editorial luxury hero
 *
 * Uses a responsive 12-column editorial layout pairing kinetic typography,
 * the signature Zero-Bleach Pure Vegan Hair Colour guarantee, and real salon imagery.
 */
interface HeroProps {
  onBookingOpen: () => void;
  onExploreVeganColor: () => void;
}

export default function HeroScrollytelling({
  onBookingOpen,
  onExploreVeganColor,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-12"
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
          {/* Left Column — Narrative, Botanical USP & CTAs */}
          <div className="lg:col-span-7">
            {/* Trust Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-xs font-semibold tracking-wide"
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
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[60px] font-bold leading-[1.06] mb-3.5"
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
              className="text-base sm:text-lg mb-4 max-w-xl leading-relaxed"
              style={{
                color: "var(--color-deep-slate-light)",
                fontFamily: "var(--font-body)",
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Welcome to Nexa Beauty Salon — Silvassa&apos;s trusted luxury destination for
              hair transformations, bridal artistry, facials, and nails.
            </motion.p>

            {/* ── Signature Botanical USP Highlight: 0% Bleach · Pure Natural & Vegan Hair Colour ── */}
            <motion.div
              id="hero-vegan-highlight"
              className="mb-5 max-w-xl rounded-2xl p-4 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(236, 253, 245, 0.92) 0%, rgba(255, 251, 247, 0.95) 65%, rgba(253, 248, 245, 0.95) 100%)",
                border: "1px solid rgba(21, 128, 61, 0.24)",
                boxShadow: "0 8px 28px rgba(21, 128, 61, 0.08)",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.55 }}
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ background: "linear-gradient(180deg, #15803D, var(--color-rose-gold))" }}
                aria-hidden="true"
              />
              <div className="flex items-start gap-3.5 pl-1.5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    background: "rgba(21, 128, 61, 0.12)",
                    color: "#15803D",
                    border: "1px solid rgba(21, 128, 61, 0.2)",
                  }}
                >
                  <Leaf size={19} strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        background: "#15803D",
                        color: "#FFFFFF",
                      }}
                    >
                      0% Bleach Guarantee
                    </span>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: "#166534" }}
                    >
                      100% Pure Natural &amp; Vegan
                    </span>
                  </div>
                  <p
                    className="text-sm sm:text-[15px] font-semibold leading-snug mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-deep-slate)",
                    }}
                  >
                    Luminous Hair Colour — Without a Single Drop of Bleach
                  </p>
                  <p
                    className="text-xs sm:text-[13px] leading-relaxed mb-2.5"
                    style={{ color: "var(--color-deep-slate-light)" }}
                  >
                    Rich balayage, dimensional highlights, and global shades powered by pure
                    botanical vegan pigments for mirror shine and zero damage.
                  </p>
                  <button
                    type="button"
                    onClick={onExploreVeganColor}
                    className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-all hover:gap-2.5"
                    style={{ color: "#15803D" }}
                  >
                    Explore Zero-Bleach Colour Menu <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-3.5 mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.5 }}
            >
              <button
                id="hero-book-btn"
                className="btn-primary text-sm sm:text-base px-7 py-3.5"
                onClick={onBookingOpen}
                type="button"
              >
                Book Your Glow-Up
                <ArrowRight size={18} />
              </button>

              <button
                className="btn-secondary text-sm sm:text-base px-7 py-3.5"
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
              transition={{ delay: 0.56, duration: 0.5 }}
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
                className="relative aspect-[4/4.7] max-h-[530px] w-full rounded-[28px] overflow-hidden shadow-2xl"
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
                  className="absolute inset-x-0 top-0 h-24"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(26, 26, 26, 0.45), transparent)",
                  }}
                />
                <div className="absolute top-4 left-4 text-white">
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
                    style={{
                      background: "rgba(183, 110, 121, 0.92)",
                      color: "#FFFFFF",
                    }}
                  >
                    <Sparkles size={10} /> Real Client Look
                  </span>
                </div>
              </div>

              {/* Floating Zero-Bleach Vegan Balayage Detail Inset */}
              <button
                type="button"
                onClick={onExploreVeganColor}
                className="hidden md:block absolute -bottom-5 -left-5 w-36 h-36 rounded-2xl overflow-hidden shadow-xl cursor-pointer group p-0 text-left transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  border: "3px solid #FFFBF7",
                  boxShadow: "0 16px 36px rgba(21, 128, 61, 0.22)",
                }}
                aria-label="Explore Zero-Bleach Pure Vegan Hair Colour Menu"
              >
                <Image
                  src="/images/gallery-balayage.png"
                  alt="Zero-Bleach Pure Natural & Vegan Balayage Hair Colour at Nexa Salon"
                  fill
                  sizes="144px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-x-0 bottom-0 px-2.5 py-2 flex items-center gap-1"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(16, 42, 27, 0.94), rgba(16, 42, 27, 0.6) 75%, transparent)",
                  }}
                >
                  <Leaf size={11} className="text-emerald-300 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white leading-none">
                    0% Bleach · Vegan
                  </span>
                </div>
              </button>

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
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--color-pearl), transparent)",
        }}
      />
    </section>
  );
}
