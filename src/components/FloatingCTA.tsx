"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { trackButtonClick } from "@/lib/analytics";

/**
 * FloatingCTA — Sticky WhatsApp + Call buttons
 *
 * Layered at z-40 so it remains visible while scrolling,
 * while staying cleanly underneath the Navbar (z-50), Mobile Drawer (z-[60]),
 * and Modals / Lightboxes (z-[70]).
 */

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-3 items-end">
      {/* Call Button — Secondary */}
      <motion.a
        href="tel:+918980985506"
        onClick={() => trackButtonClick("Floating Call Button")}
        className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all"
        style={{
          background: "var(--color-rose-gold)",
          color: "white",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Call Nexa Salon"
        title="Call Now"
      >
        <Phone size={20} />
      </motion.a>

      {/* WhatsApp Button — Primary */}
      <motion.a
        href="https://wa.me/918980985506?text=Hi%20Nexa%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackButtonClick("Floating WhatsApp Button")}
        className="flex items-center gap-2.5 px-5 py-3.5 rounded-full shadow-xl font-semibold text-sm"
        style={{
          background: "#16A34A",
          color: "white",
          fontFamily: "var(--font-body)",
          animation: "whatsapp-pulse 3s infinite",
        }}
        whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(22, 163, 74, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={20} />
        <span className="hidden sm:inline">Book on WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </motion.a>
    </div>
  );
}
