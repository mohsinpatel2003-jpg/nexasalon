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
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* ── Top Info Bar ── */}
      <div
        className="hidden lg:block w-full py-2 text-xs tracking-wide border-b border-[rgba(212,175,55,0.15)]"
        style={{
          background: "var(--color-obsidian-soft)",
          color: "rgba(245,245,247,0.75)",
        }}
      >
        <div className="container-luxury flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone size={12} className="text-[var(--color-gold)]" />
              <a href="tel:+918980985506" className="hover:text-[var(--color-gold)] transition-colors">+91 89809 85506</a>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-[var(--color-gold)]" />
              Premaldeep Square, Silvassa
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-[var(--color-gold)]" />
            Open All Days 10AM–8PM | Weekend booking recommended
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <motion.header
        id="main-navbar"
        className={`fixed top-0 lg:top-[33px] left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-surface-strong shadow-lg lg:!top-0"
            : "bg-transparent border-b border-[rgba(212,175,55,0.05)]"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="container-luxury flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center gap-2.5 cursor-pointer no-underline"
            aria-label="Nexa Home"
          >
            <Logo height="42px" lightMode={isScrolled} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-medium relative cursor-pointer no-underline nav-link-hover text-[var(--color-platinum)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button
              id="navbar-book-btn"
              className="btn-primary"
              onClick={onBookingOpen}
              type="button"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2 rounded-xl"
            style={{ color: "var(--color-platinum)", background: "transparent", border: "none" }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            type="button"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer Panel */}
            <motion.div
              id="mobile-drawer"
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[380px] z-[100] lg:hidden overflow-y-auto"
              style={{
                background: "var(--color-obsidian-soft)",
                borderLeft: "1px solid var(--color-glass-border)",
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
              {/* Close Button */}
              <div className="flex justify-end p-5">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl"
                  style={{
                    background: "rgba(212,175,55,0.1)",
                    color: "var(--color-platinum)",
                    border: "none",
                  }}
                  aria-label="Close menu"
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="px-6 pb-8" role="navigation" aria-label="Mobile navigation">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="block py-4 text-lg font-medium cursor-pointer no-underline"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-platinum)",
                      borderBottom: "1px solid var(--color-glass-border-light)",
                    }}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: 0.1 + i * 0.06,
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                    }}
                  >
                    {link.label}
                  </motion.a>
                ))}

                {/* Mobile CTA */}
                <button
                  className="btn-primary w-full mt-8"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookingOpen();
                  }}
                  type="button"
                >
                  Book Your Appointment
                </button>

                {/* Mobile Contact Info */}
                <div className="mt-8 space-y-3 text-sm" style={{ color: "var(--color-platinum-dark)" }}>
                  <div className="flex items-center gap-2">
                    <Phone size={14} style={{ color: "var(--color-gold)" }} />
                    <a href="tel:+918980985506" className="hover:text-[var(--color-gold)] transition-colors">+91 89809 85506</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} style={{ color: "var(--color-gold)" }} />
                    Premaldeep Square, Silvassa
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} style={{ color: "var(--color-gold)" }} />
                    Open All Days: 10AM–8PM (Weekend booking recommended)
                  </div>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
