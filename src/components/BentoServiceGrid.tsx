"use client";

import { useMemo } from "react";
import {
  Scissors,
  Palette,
  Sparkles,
  Heart,
  Gem,
  Crown,
  Flower2,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, type ServiceIconKey } from "@/data/services";
import ServiceDetailModal, { type ServiceDetailWithIcon } from "./ServiceDetailModal";

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  scissors: Scissors,
  palette: Palette,
  sparkles: Sparkles,
  crown: Crown,
  heart: Heart,
  gem: Gem,
  flower: Flower2,
};

const servicesWithIcons: ServiceDetailWithIcon[] = SERVICES.map((service) => ({
  ...service,
  icon: ICON_MAP[service.iconKey],
}));

interface BentoServiceGridProps {
  onBookService: (serviceName?: string) => void;
  activeServiceId: string | null;
  onActiveServiceChange: (id: string | null) => void;
}

export default function BentoServiceGrid({
  onBookService,
  activeServiceId,
  onActiveServiceChange,
}: BentoServiceGridProps) {
  const selectedService = useMemo(
    () => servicesWithIcons.find((s) => s.id === activeServiceId) ?? null,
    [activeServiceId]
  );

  return (
    <section id="services" className="section-padding gradient-mesh">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-gsap="section-heading">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-rose-gold)" }}
          >
            Our Expertise
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Curated{" "}
            <span style={{ color: "var(--color-rose-gold)" }}>Beauty</span> Services
          </h2>
          <div className="divider-rose mx-auto" data-gsap="divider" />
          <p
            className="mt-4 text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            Every service at Nexa is a carefully orchestrated experience — featuring our
            signature 0% bleach, pure natural &amp; vegan hair colour alongside bespoke hair,
            skin, bridal, and nail care.
          </p>
        </div>

        {/* Bento Grid — Explicit 12-column placement */}
        <div
          className="bento-grid-explicit"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "clamp(12px, 2vw, 20px)",
          }}
        >
          {servicesWithIcons.map((service) => {
            const isBotanicalHighlight = Boolean(
              service.tag && /vegan|bleach/i.test(service.tag)
            );
            return (
              <div
                key={service.id}
                className="bento-card flex flex-col"
                data-gsap="bento-card"
                style={{
                  gridColumn: `span ${service.gridSpan}`,
                  borderColor: isBotanicalHighlight
                    ? "rgba(21, 128, 61, 0.25)"
                    : undefined,
                }}
              >
                {/* Tag Badge */}
                {service.tag && (
                  <span
                    className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={
                      isBotanicalHighlight
                        ? {
                            background: "rgba(21, 128, 61, 0.1)",
                            color: "#15803D",
                            border: "1px solid rgba(21, 128, 61, 0.22)",
                          }
                        : {
                            background: "rgba(183, 110, 121, 0.12)",
                            color: "var(--color-rose-gold-dark)",
                          }
                    }
                  >
                    {isBotanicalHighlight && <Leaf size={11} />}
                    {service.tag}
                  </span>
                )}

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={
                    isBotanicalHighlight
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(21,128,61,0.12), rgba(183,110,121,0.1))",
                          color: "#15803D",
                        }
                      : {
                          background:
                            "linear-gradient(135deg, rgba(183,110,121,0.1), rgba(224,191,184,0.12))",
                          color: "var(--color-rose-gold)",
                        }
                  }
                >
                  <service.icon size={22} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3
                  className="text-xl md:text-2xl font-semibold mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-deep-slate)",
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-deep-slate-light)" }}
                >
                  {service.description}
                </p>

                {/* Price Range & Menu CTA */}
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: isBotanicalHighlight ? "#15803D" : "var(--color-rose-gold-dark)",
                    }}
                  >
                    {service.priceRange}
                  </span>
                  <button
                    className="text-xs font-semibold px-3.5 py-2 rounded-full cursor-pointer bento-learn-more transition-all duration-200 active:scale-95"
                    style={{
                      background: "var(--color-cream)",
                      color: "var(--color-deep-slate)",
                      border: "1px solid var(--color-glass-border)",
                    }}
                    onClick={() => onActiveServiceChange(service.id)}
                    type="button"
                  >
                    View Menu →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ServiceDetailModal
        isOpen={Boolean(selectedService)}
        onClose={() => onActiveServiceChange(null)}
        service={selectedService}
        onBookNow={(serviceName) => onBookService(serviceName)}
      />
    </section>
  );
}
