"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroScrollytelling from "@/components/HeroScrollytelling";
import BentoServiceGrid from "@/components/BentoServiceGrid";
import MakeupGallery from "@/components/MakeupGallery";
import WhyChooseNexa from "@/components/WhyChooseNexa";
import AboutSection from "@/components/AboutSection";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import BookingModal from "@/components/BookingModal";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import { useGsapNarrative } from "@/hooks/useGsapNarrative";
import { trackPageView } from "@/lib/analytics";
import { useEffect } from "react";

/**
 * Home Page — Main composition layer
 *
 * Section flow optimized for conversion:
 * Hero → Services (with menu) → Gallery → Why Choose Us → About → Testimonials → Footer
 *
 * The useGsapNarrative hook is initialized with the main container ref,
 * targeting all data-gsap attributes within child components.
 */
export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Initialize GSAP ScrollTrigger narrative for the entire page
  useGsapNarrative(mainRef);

  useEffect(() => {
    trackPageView("Home Page");
  }, []);

  const handleBookingOpen = () => {
    import("@/lib/analytics").then((m) => m.trackButtonClick("Hero Booking Button"));
    setIsBookingOpen(true);
  };
  const handleBookingClose = () => setIsBookingOpen(false);

  return (
    <>
      <Navbar onBookingOpen={handleBookingOpen} />

      <main ref={mainRef} id="main-content">
        {/* 1. Hero — Full viewport scrollytelling with trust badges */}
        <HeroScrollytelling onBookingOpen={handleBookingOpen} />

        {/* 2. Services — Bento Grid with integrated menu modals */}
        <BentoServiceGrid />

        {/* 3. Portfolio Gallery — Real transformations */}
        <MakeupGallery />

        {/* 4. Why Choose Us — Trust & differentiators */}
        <WhyChooseNexa />

        {/* 5. About — Brand story & value propositions */}
        <AboutSection />

        {/* 6. Testimonials — Auto-rotating carousel with real reviews */}
        <TestimonialCarousel />

        {/* 7. Footer — CTA banner, contact, map, social */}
        <Footer onBookingOpen={handleBookingOpen} />
      </main>

      {/* Floating WhatsApp + Call buttons — always visible */}
      <FloatingCTA />

      {/* Booking Modal — Radix Dialog overlay */}
      <BookingModal isOpen={isBookingOpen} onClose={handleBookingClose} />
    </>
  );
}
