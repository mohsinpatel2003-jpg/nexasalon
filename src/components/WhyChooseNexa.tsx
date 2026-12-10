"use client";

import { motion } from "framer-motion";
import { Shield, Award, Leaf, Heart, Star, Clock } from "lucide-react";

/**
 * WhyChooseNexa — Conversion-focused trust & differentiator section
 *
 * Positioned between Gallery and About to reinforce value before
 * the visitor reads the brand story. Uses animated counters and
 * clear benefit statements that answer "Why should I choose this salon?"
 */

const reasons = [
  {
    icon: Award,
    title: "Certified Experts",
    description:
      "Our stylists are trained by L'Oréal, Wella, and Schwarzkopf Professional — bringing international-grade skills to every appointment.",
  },
  {
    icon: Leaf,
    title: "0% Bleach · Pure Vegan Colour",
    description:
      "We colour hair with 100% pure natural and vegan formulas without a single drop of bleach — protecting your hair's natural health, softness, and lasting shine.",
    highlight: true,
  },
  {
    icon: Shield,
    title: "Hygiene You Can Trust",
    description:
      "UV-sterilized tools, freshly laundered towels, and sanitized stations between every client. Your safety is our non-negotiable standard.",
  },
  {
    icon: Star,
    title: "4.9★ Google Rated",
    description:
      "With 1000+ happy clients and a 4.9-star Google rating, our results speak louder than words. Read our reviews — they're all real.",
  },
  {
    icon: Heart,
    title: "Personalized Consultations",
    description:
      "No cookie-cutter treatments. Every visit starts with a one-on-one consultation to understand your hair type, skin needs, and personal style.",
  },
  {
    icon: Clock,
    title: "Open 7 Days a Week",
    description:
      "We're here for you every day from 10 AM to 8 PM. Walk-ins welcome on weekdays — just book ahead for weekends to guarantee your slot.",
  },
];

export default function WhyChooseNexa() {
  return (
    <section
      className="section-padding"
      style={{
        background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-warm-white) 100%)",
      }}
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-gsap="section-heading">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-rose-gold)" }}
          >
            Why Nexa
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Why Silvassa{" "}
            <span style={{ color: "var(--color-rose-gold)" }}>Trusts</span> Us
          </h2>
          <div className="divider-rose mx-auto" data-gsap="divider" />
          <p
            className="mt-4 text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            We don&apos;t just style hair — we build confidence. Here&apos;s what makes
            Nexa Beauty Salon the most trusted name in the region.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              className="bento-card flex flex-col"
              data-gsap="bento-card"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 8px 28px rgba(183,110,121,0.12)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={
                  "highlight" in reason && reason.highlight
                    ? {
                        background: "rgba(21, 128, 61, 0.1)",
                        color: "#15803D",
                      }
                    : {
                        background:
                          "linear-gradient(135deg, rgba(183,110,121,0.08), rgba(224,191,184,0.08))",
                        color: "var(--color-rose-gold)",
                      }
                }
              >
                <reason.icon size={22} strokeWidth={1.5} />
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-deep-slate)",
                }}
              >
                {reason.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-deep-slate-light)" }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
