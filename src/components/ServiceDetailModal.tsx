"use client";

import { motion, AnimatePresence } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Clock, ArrowRight, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ─────────── Types ─────────── */

export interface MenuItem {
  name: string;
  duration?: string;
  price: string;
  description: string;
  benefit: string;
  badge?: string;
}

export interface MenuSection {
  heading: string;
  items: MenuItem[];
}

export interface ServiceDetail {
  title: string;
  description: string;
  priceRange: string;
  icon: LucideIcon;
  tag?: string;
  fullDetails: {
    duration: string;
    benefits: string[];
    process: string;
  };
  menuSections?: MenuSection[];
  gridArea?: string;
}

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceDetail | null;
  onBookNow: () => void;
}

/* ─────────── Badge Color Helper ─────────── */

function badgeStyle(badge: string) {
  switch (badge) {
    case "Most Popular":
    case "Signature":
      return { background: "linear-gradient(135deg, #b76e79, #9a5862)", color: "#fff" };
    case "Best Value":
      return { background: "linear-gradient(135deg, #2d8a4e, #1a6b37)", color: "#fff" };
    case "Recommended":
    case "Most Recommended":
      return { background: "linear-gradient(135deg, #c8a44e, #a8882e)", color: "#fff" };
    default:
      return { background: "#1a1a1a", color: "#fff" };
  }
}

/* ─────────── Component ─────────── */

export default function ServiceDetailModal({
  isOpen,
  onClose,
  service,
  onBookNow,
}: ServiceDetailModalProps) {
  if (!service) return null;

  const hasMenu = service.menuSections && service.menuSections.length > 0;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby="service-modal-desc">
              <motion.div
                className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-6"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                {/* ── Full-screen menu card ── */}
                <div
                  className="w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden rounded-3xl relative"
                  style={{
                    background: "#faf8f6",
                    boxShadow: "0 25px 60px -12px rgba(0, 0, 0, 0.45)",
                    border: "1px solid rgba(255,255,255,0.5)",
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* ── Header Banner ── */}
                  <div
                    className="relative px-6 md:px-8 pt-6 pb-5 shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #1a1a1a 0%, #2d2320 100%)",
                      color: "white",
                    }}
                  >
                    {/* Close */}
                    <Dialog.Close asChild>
                      <button
                        className="absolute top-4 right-4 p-2 rounded-full z-20 transition-all hover:scale-110 active:scale-95"
                        style={{
                          background: "rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.8)",
                          border: "none",
                          cursor: "pointer",
                        }}
                        aria-label="Close"
                        type="button"
                      >
                        <X size={18} />
                      </button>
                    </Dialog.Close>

                    {/* Title row */}
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <service.icon size={22} strokeWidth={1.5} className="text-white" />
                      </div>
                      <div>
                        {service.tag && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest mb-1 bg-white/15 text-white/80 border border-white/10">
                            {service.tag}
                          </span>
                        )}
                        <Dialog.Title asChild>
                          <h2
                            className="text-xl md:text-2xl font-bold leading-tight"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {service.title}
                          </h2>
                        </Dialog.Title>
                      </div>
                    </div>

                    {/* Quick info pills */}
                    <div className="flex items-center gap-3 mt-3">
                      <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/10 text-white/80">
                        <Clock size={12} />
                        {service.fullDetails.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/10 text-white/80 font-semibold">
                        {service.priceRange}
                      </span>
                    </div>
                  </div>

                  {/* Hidden description for accessibility */}
                  <Dialog.Description id="service-modal-desc" className="sr-only">
                    Full service menu and pricing for {service.title}
                  </Dialog.Description>

                  {/* ── Scrollable Menu Body ── */}
                  <div className="flex-1 overflow-y-auto px-6 md:px-8 py-5">
                    {hasMenu && service.menuSections!.map((section, sIdx) => (
                      <div key={sIdx} className="mb-6 last:mb-2">
                        {/* Section Heading */}
                        <div className="flex items-center gap-2.5 mb-4">
                          <div className="w-1 h-5 rounded-full" style={{ background: "var(--color-rose-gold)" }} />
                          <h3
                            className="text-base font-bold uppercase tracking-wider"
                            style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
                          >
                            {section.heading}
                          </h3>
                        </div>

                        {/* Menu Items — Clean card rows */}
                        <div className="space-y-2.5">
                          {section.items.map((item, iIdx) => (
                            <div
                              key={iIdx}
                              className="rounded-2xl p-4 transition-all duration-200 hover:shadow-md group"
                              style={{
                                background: "white",
                                border: "1px solid rgba(0,0,0,0.04)",
                              }}
                            >
                              {/* Row 1: Name + Price */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-2 flex-wrap flex-1 min-w-0">
                                  <h4
                                    className="text-[15px] font-semibold leading-snug"
                                    style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
                                  >
                                    {item.name}
                                  </h4>
                                  {item.badge && (
                                    <span
                                      className="inline-flex items-center gap-0.5 px-2 py-[3px] rounded-full text-[9px] font-bold uppercase tracking-wider whitespace-nowrap"
                                      style={badgeStyle(item.badge)}
                                    >
                                      ★ {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  {item.duration && (
                                    <span
                                      className="text-[11px] px-2.5 py-1 rounded-lg font-medium"
                                      style={{ background: "rgba(183,110,121,0.06)", color: "var(--color-deep-slate-light)" }}
                                    >
                                      {item.duration}
                                    </span>
                                  )}
                                  <span
                                    className="text-base font-bold whitespace-nowrap"
                                    style={{ fontFamily: "var(--font-display)", color: "var(--color-rose-gold)" }}
                                  >
                                    {item.price}
                                  </span>
                                </div>
                              </div>

                              {/* Row 2: Description */}
                              <p
                                className="text-[13px] mt-1.5 leading-relaxed"
                                style={{ color: "var(--color-deep-slate-light)" }}
                              >
                                {item.description}
                              </p>

                              {/* Row 3: Benefit */}
                              <div className="flex items-center gap-1.5 mt-2">
                                <Star size={10} fill="var(--color-rose-gold)" style={{ color: "var(--color-rose-gold)" }} className="shrink-0" />
                                <p className="text-xs font-medium" style={{ color: "var(--color-rose-gold)" }}>
                                  {item.benefit}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* If no menu, show the old-style details */}
                    {!hasMenu && (
                      <div className="space-y-4">
                        <p className="text-sm leading-relaxed" style={{ color: "var(--color-deep-slate-light)" }}>
                          {service.fullDetails.process}
                        </p>
                        <ul className="space-y-2">
                          {service.fullDetails.benefits.map((b, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--color-deep-slate)" }}>
                              <Star size={12} fill="var(--color-rose-gold)" style={{ color: "var(--color-rose-gold)" }} className="shrink-0 mt-0.5" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* ── Sticky Bottom CTA ── */}
                  <div
                    className="shrink-0 px-6 md:px-8 py-4 flex items-center justify-between gap-4"
                    style={{
                      background: "white",
                      borderTop: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <p className="text-xs" style={{ color: "var(--color-deep-slate-light)" }}>
                      <span className="block text-sm font-bold mb-0.5" style={{ color: "var(--color-deep-slate)" }}>
                        Ready to book?
                      </span>
                      Free consultation included.
                    </p>
                    <button
                      className="btn-primary shrink-0 shadow-lg"
                      onClick={() => {
                        onClose();
                        setTimeout(onBookNow, 300);
                      }}
                      type="button"
                    >
                      Book Now <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
