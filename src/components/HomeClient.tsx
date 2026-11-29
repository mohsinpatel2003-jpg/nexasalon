"use client";

import { useState, useRef, useEffect, useCallback } from "react";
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
import { trackPageView, trackButtonClick } from "@/lib/analytics";

export default function HomeClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  useGsapNarrative(mainRef);

  useEffect(() => {
    trackPageView("Home Page");
  }, []);

  const handleBookingOpen = useCallback((serviceName?: string) => {
    trackButtonClick(serviceName ? `Book: ${serviceName}` : "Open Booking Modal");
    setPreselectedService(typeof serviceName === "string" ? serviceName : "");
    setIsBookingOpen(true);
  }, []);

  const handleBookingClose = useCallback(() => {
    setIsBookingOpen(false);
    setPreselectedService("");
  }, []);

  return (
    <>
      <Navbar onBookingOpen={() => handleBookingOpen()} />

      <main ref={mainRef} id="main-content">
        <HeroScrollytelling onBookingOpen={() => handleBookingOpen()} />

        <BentoServiceGrid onBookService={handleBookingOpen} />

        <MakeupGallery />

        <WhyChooseNexa />

        <AboutSection />

        <TestimonialCarousel />

        <Footer onBookingOpen={() => handleBookingOpen()} />
      </main>

      <FloatingCTA />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleBookingClose}
        preselectedService={preselectedService}
      />
    </>
  );
}
