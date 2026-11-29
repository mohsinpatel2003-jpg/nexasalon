"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#footer-contact" },
];

export default function Navbar({ onBookingOpen }: { onBookingOpen: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on Escape and lock body scroll while open
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link rounded-br-xl text-sm font-semibold">
        Skip to main content
      </a>

      {/* ── Top Info Bar ── */}
      <div
        className="hidden lg:block w-full py-2 text-xs tracking-wide border-b"
        style={{
          background: "var(--color-onyx)",
          borderColor: "rgba(183, 110, 121, 0.2)",
          color: "rgba(250, 250, 250, 0.85)",
        }}
      >
        <div className="container-luxury flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone size={12} style={{ color: "var(--color-rose-gold-light)" }} />
              <a
                href="tel:+918980985506"
                className="hover:text-[var(--color-rose-gold-light)] transition-colors"
              >
                +91 89809 85506
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={12} style={{ color: "var(--color-rose-gold-light)" }} />
              Premaldeep Square, Kilvani Naka, Silvassa
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} style={{ color: "var(--color-rose-gold-light)" }} />
            Open All Days 10 AM – 8 PM · Weekend booking recommended
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <motion.header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-surface-strong shadow-lg lg:top-0"
            : "bg-white/60 backdrop-blur-md border-b border-[rgba(183,110,121,0.1)] lg:top-[33px]"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
      >
        <div className="container-luxury flex items-center justify-between h-[72px]">
          {/* Logo — always lightMode on pearl/white header */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center cursor-pointer no-underline rounded-lg focus-visible:outline-2 focus-visible:outline-[var(--color-rose-gold)] focus-visible:outline-offset-4"
            aria-label="Nexa Beauty Salon Home"
          >
            <Logo height={40} lightMode />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            role="navigation"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-medium relative cursor-pointer no-underline nav-link-hover py-1"
                style={{ color: "var(--color-deep-slate)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button
              id="navbar-book-btn"
              className="btn-primary py-3 px-6 text-sm"
              onClick={onBookingOpen}
              type="button"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2.5 rounded-xl transition-colors hover:bg-[rgba(183,110,121,0.08)]"
            style={{
              color: "var(--color-deep-slate)",
              background: "transparent",
              border: "1px solid rgba(183,110,121,0.15)",
            }}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-drawer"
            type="button"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[380px] z-[60] lg:hidden overflow-y-auto flex flex-col justify-between"
              style={{
                background: "var(--color-onyx)",
                borderLeft: "1px solid rgba(183, 110, 121, 0.25)",
                boxShadow: "-12px 0 40px rgba(0, 0, 0, 0.4)",
              }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                mass: 0.8,
              }}
            >
              <div>
                {/* Header & Close Button */}
                <div
                  className="flex items-center justify-between p-5 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  <Logo height={34} lightMode={false} />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl cursor-pointer transition-colors hover:bg-white/10"
                    style={{
                      background: "rgba(183, 110, 121, 0.16)",
                      color: "#FAFAFA",
                      border: "1px solid rgba(183, 110, 121, 0.3)",
                    }}
                    aria-label="Close menu"
                    type="button"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="px-6 py-4" role="navigation" aria-label="Mobile navigation">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="block py-4 text-lg font-medium cursor-pointer no-underline transition-colors hover:text-[var(--color-rose-gold-light)]"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "#FAFAFA",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                      initial={{ x: 30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        delay: 0.05 + i * 0.05,
                        duration: 0.3,
                      }}
                    >
                      {link.label}
                    </motion.a>
                  ))}

                  {/* Mobile CTA */}
                  <button
                    className="btn-primary w-full mt-7"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onBookingOpen();
                    }}
                    type="button"
                  >
                    Book Your Appointment
                  </button>
                </nav>
              </div>

              {/* Mobile Contact Info */}
              <div
                className="px-6 py-6 space-y-3 text-sm border-t"
                style={{
                  borderColor: "rgba(255,255,255,0.08)",
                  color: "rgba(250, 250, 250, 0.78)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Phone size={14} style={{ color: "var(--color-rose-gold-light)" }} />
                  <a
                    href="tel:+918980985506"
                    className="hover:text-[var(--color-rose-gold-light)] transition-colors"
                  >
                    +91 89809 85506
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={14} style={{ color: "var(--color-rose-gold-light)" }} />
                  <span>Premaldeep Square, Kilvani Naka, Silvassa</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={14} style={{ color: "var(--color-rose-gold-light)" }} />
                  <span>Open All Days: 10 AM – 8 PM</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
