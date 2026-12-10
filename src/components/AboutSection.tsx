"use client";

import { motion } from "framer-motion";
import { Award, Heart, Leaf, Shield } from "lucide-react";

/**
 * AboutSection — Luxury brand story with value propositions
 * 
 * Communicates trust, expertise, and premium positioning.
 * Uses GSAP data attributes for scroll-triggered reveals.
 */

const values = [
  {
    icon: Award,
    title: "8+ Years of Mastery",
    description:
      "Over a decade of perfecting beauty techniques, staying ahead of global trends, and delivering consistent excellence to every client who walks through our doors.",
  },
  {
    icon: Leaf,
    title: "0% Bleach · Pure Vegan Colour",
    description:
      "Our hair colour services use 100% pure natural and vegan pigments without a single drop of bleach, alongside authentic L'Oréal, Schwarzkopf, and MAC cosmetics.",
  },
  {
    icon: Shield,
    title: "Hygiene First",
    description:
      "Every tool is UV-sterilized. Every towel is freshly laundered. Every surface is sanitized between clients. Your safety isn't a feature — it's our foundation.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description:
      "No cookie-cutter treatments. We begin every visit with a consultation to understand your unique needs, skin type, and personal style before recommending any service.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding" style={{ background: "var(--color-pearl)" }}>
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Story */}
          <div data-gsap="section-heading">
            <span
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
              style={{ color: "var(--color-rose-gold)" }}
            >
              Our Story
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Most{" "}
              <span style={{ color: "var(--color-rose-gold)" }}>Trusted</span>{" "}
              Beauty Destination
            </h2>
            <div className="divider-rose" data-gsap="divider" />

            <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: "var(--color-deep-slate-light)" }}>
              <p>
                Located in the heart of Silvassa at Premaldeep Square, Nexa Beauty Salon was
                born from a simple belief: every person deserves to feel extraordinary. What
                started as a small, passionate studio has grown into the region&apos;s most
                sought-after beauty destination.
              </p>
              <p>
                Led by an owner who has trained extensively in specialist, professional environments
                with industry giants like L&apos;Oréal, Wella, and Schwarzkopf Professional, our team of certified stylists
                and aestheticians brings world-class expertise to every service. We combine these cutting-edge techniques
                with genuine warmth — because luxury should feel comfortable, not intimidating.
              </p>
              <p>
                Today, we proudly serve over 1000+ loyal clients across Silvassa and the surrounding regions.
                Our 4.9-star Google rating isn&apos;t just a number — it&apos;s a promise we renew with every appointment.
              </p>
            </div>
          </div>

          {/* Right — Value Props Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value) => (
              <motion.div
                key={value.title}
                className="bento-card"
                data-gsap="bento-card"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 28px rgba(183,110,121,0.12)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={
                    value.icon === Leaf
                      ? {
                          background: "rgba(21, 128, 61, 0.1)",
                          color: "#15803D",
                        }
                      : {
                          background: "rgba(183, 110, 121, 0.08)",
                          color: "var(--color-rose-gold)",
                        }
                  }
                >
                  <value.icon size={20} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-deep-slate)",
                  }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-deep-slate-light)" }}
                >
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
