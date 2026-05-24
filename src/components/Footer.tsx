"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  Heart,
  ExternalLink,
} from "lucide-react";
import { trackButtonClick } from "@/lib/analytics";
import Logo from "./Logo";

/* Inline SVG social icons (Official Brand Shapes) */
const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsAppIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Client Reviews", href: "#testimonials" },
  { label: "Contact Us", href: "#footer-contact" },
];

export default function Footer({ onBookingOpen }: { onBookingOpen: () => void }) {
  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="footer-contact"
      className="footer-dark"
      data-gsap="footer"
    >
      {/* ── CTA Banner ── */}
      <div
        className="py-16 md:py-20 relative overflow-hidden border-t border-[rgba(212,175,55,0.15)]"
        style={{
          background:
            "linear-gradient(135deg, var(--color-gold-dark) 0%, #111112 100%)",
        }}
      >
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-5"
            style={{ background: "var(--color-gold)" }}
          />
          <div
            className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full opacity-5"
            style={{ background: "var(--color-gold)" }}
          />
        </div>

        <div className="container-luxury text-center relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[var(--color-platinum)] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-display)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready for Your Transformation?
          </motion.h2>
          <motion.p
            className="text-base md:text-lg mb-8 max-w-xl mx-auto text-[var(--color-platinum)] opacity-80"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Your most beautiful version is just one appointment away.
            Book now and experience the Nexa difference.
          </motion.p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <button
              id="footer-book-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full cursor-pointer btn-footer-cta"
              style={{
                background: "var(--color-gold)",
                color: "var(--color-obsidian)",
                border: "none",
                fontFamily: "var(--font-body)",
                width: "100%",
                maxWidth: "300px"
              }}
              onClick={() => {
                trackButtonClick("Footer Book Appointment Button");
                onBookingOpen();
              }}
              type="button"
            >
              Book Your Appointment <ArrowRight size={18} />
            </button>

            <a
              href="https://wa.me/918980985506"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackButtonClick("WhatsApp Button")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full cursor-pointer"
              style={{
                background: "#25D366", // WhatsApp Green
                color: "white",
                border: "none",
                fontFamily: "var(--font-body)",
                width: "100%",
                maxWidth: "300px"
              }}
            >
              Chat on WhatsApp <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="py-16" style={{ background: "var(--color-obsidian)" }}>
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="mb-5">
                <Logo height="42px" />
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--color-platinum-dark)" }}>
                Your premier luxury beauty destination in Silvassa. Where artistry meets
                expertise, and every visit is a celebration of you.
              </p>
              {/* Social Icons */}
              <div className="flex gap-3">
                {[
                  {
                    icon: InstagramIcon,
                    label: "Instagram",
                    href: "https://www.instagram.com/nexa.salon/",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    color: "#E1306C",
                    bg: "rgba(225, 48, 108, 0.08)",
                    borderColor: "rgba(225, 48, 108, 0.2)",
                    hoverBg: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                    hoverBorderColor: "#E1306C",
                  },
                  {
                    icon: WhatsAppIcon,
                    label: "WhatsApp",
                    href: "https://wa.me/918980985506",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    color: "#25D366",
                    bg: "rgba(37, 211, 102, 0.08)",
                    borderColor: "rgba(37, 211, 102, 0.2)",
                    hoverBg: "#25D366",
                    hoverBorderColor: "#25D366",
                  },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.target}
                    rel={social.rel}
                    onClick={() => trackButtonClick(`Footer: ${social.label} Icon`)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
                    style={{
                      background: social.bg,
                      color: social.color,
                      border: `1px solid ${social.borderColor}`,
                    }}
                    whileHover={{
                      scale: 1.1,
                      background: social.hoverBg,
                      color: "#ffffff",
                      borderColor: social.hoverBorderColor,
                      boxShadow: `0 0 15px ${social.color}33`,
                    }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4
                className="text-sm font-semibold uppercase tracking-wider mb-5 text-[var(--color-gold)]"
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        trackButtonClick(`Footer Link: ${link.label}`);
                        scrollTo(link.href);
                      }}
                      className="text-sm hover:text-[var(--color-gold)] transition-colors cursor-pointer text-[var(--color-platinum-dark)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info & Timings */}
            <div>
              <h4
                className="text-sm font-semibold uppercase tracking-wider mb-5 text-[var(--color-gold)]"
              >
                Our Location
              </h4>
              <ul className="space-y-4 text-sm text-[var(--color-platinum-dark)]">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--color-gold)]"
                  />
                  <span>
                    Shop 112, Premaldeep Square, Opp. Avanti Store, Kilvani Naka, Silvassa
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    size={16}
                    className="shrink-0 text-[var(--color-gold)]"
                  />
                  <a href="tel:+918980985506" className="hover:text-[var(--color-gold)] transition-colors">+91 89809 85506</a>
                </li>
                <li className="flex items-start gap-3 pt-3 border-t border-[rgba(255,255,255,0.06)]">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--color-gold)]"
                  />
                  <span>
                    <strong className="text-[var(--color-gold)] block mb-1">Open All Days:</strong>
                    10:00 AM – 8:00 PM
                    <br />
                    <span className="italic opacity-80 text-xs">(Appointment recommended)</span>
                  </span>
                </li>
              </ul>
            </div>

            {/* Location Map (Proper Right Side) */}
            <div className="map-column-shift">
              <h4
                className="text-sm font-semibold uppercase tracking-wider mb-5 text-[var(--color-gold)]"
              >
                Location Map
              </h4>
              <div
                className="w-full h-44 rounded-2xl overflow-hidden shadow-md"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(212,175,55,0.15)",
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3738.5!2d73.0166!3d20.2666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0c8a666666667%3A0xe54ef937a09c2fe6!2sNexa+Beauty+Salon!5e0!3m2!1sen!2sin!4v1!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(0.3) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nexa Beauty Salon Location Map"
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
            style={{
              borderTop: "1px solid rgba(212,175,55,0.1)",
              color: "var(--color-platinum-dark)",
            }}
          >
            <p>
              © {new Date().getFullYear()} Nexa Beauty Salon, Silvassa. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Crafted with <Heart size={10} fill="var(--color-gold)" color="var(--color-gold)" /> in Silvassa
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
