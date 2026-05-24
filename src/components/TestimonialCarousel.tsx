"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

/**
 * TestimonialCarousel — Bento-styled auto-rotating testimonial feed
 * 
 * Features:
 * - Auto-rotation with pause on hover
 * - Manual prev/next with spring physics
 * - 5-star rating visualization
 * - GSAP data attributes for scroll entrance
 */

interface Testimonial {
  name: string;
  service: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sunita Pandey",
    service: "Make-up, Haircut & Spa",
    rating: 5,
    text: "Best saloon in silvassa. Best service in reasonable price..& she's very knowledgeable and good person..🫶🏻",
    date: "2 months ago",
  },
  {
    name: "Namrata Pawar",
    service: "Hair Spa & Haircut",
    rating: 5,
    text: "The service is really good ,I have done hair spa & hair cut and I'm happy with the results . The saloon has kind and relaxing environment !! Highly recommend ❤️",
    date: "6 months ago",
  },
  {
    name: "Muskaan Alam Shaikh",
    service: "Acrylic Nails",
    rating: 5,
    text: "The nail extension I got is very pretty and done very neatly. Through out the whole process the staff were very friendly and genuine 👌 🙌 I personally loved the environment and staff and the service provided to me .",
    date: "A year ago",
  },
  {
    name: "Priya Sharma",
    service: "Hair Rebonding",
    rating: 5,
    text: "I've tried many salons, but Nexa is on another level. My rebonding lasted 7 months and my hair felt healthier than before. The team genuinely cares about your hair health.",
    date: "March 2026",
  },
  {
    name: "Sneha Patel",
    service: "Bridal Spa Package",
    rating: 5,
    text: "My pre-wedding experience at Nexa was magical. From the aromatherapy massage to the bridal facial — every step made me feel like royalty. My skin was absolutely glowing on my wedding day.",
    date: "February 2026",
  },
  {
    name: "Kavita Desai",
    service: "Gel Nail Art",
    rating: 5,
    text: "The nail art here is actual artistry. I got a custom floral design for my engagement and everyone kept asking where I got it done. Lasted three full weeks without chipping!",
    date: "January 2026",
  },
  {
    name: "Anjali Mehta",
    service: "Balayage Highlights",
    rating: 5,
    text: "Finally found a colorist who understands dimension and blending. My balayage looks like I stepped out of a high-end luxury salon. Worth every rupee.",
    date: "April 2026",
  },
  {
    name: "Ritu Agarwal",
    service: "Gold Facial",
    rating: 5,
    text: "I get the Gold Facial every month and the difference in my skin texture is remarkable. The ambiance at Nexa is so relaxing — it's my monthly self-care ritual now.",
    date: "March 2026",
  },
  {
    name: "Meera Joshi",
    service: "Keratin Treatment",
    rating: 5,
    text: "Living with high humidity, frizz was my biggest enemy. After my keratin treatment at Nexa, my hair is effortlessly smooth every morning. Game changer!",
    date: "April 2026",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-rotate every 5 seconds, pause on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const current = testimonials[currentIndex];

  // Get visible testimonials for the grid (show 3 at a time on desktop)
  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="section-padding" style={{ background: "var(--color-cream)" }}>
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-gsap="section-heading">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-rose-gold)" }}
          >
            Client Stories
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Loved by{" "}
            <span style={{ color: "var(--color-rose-gold)" }}>
              Silvassa
            </span>
          </h2>
          <div className="divider-rose mx-auto" data-gsap="divider" />
          <p
            className="mt-4 text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            Don&apos;t just take our word for it. Here&apos;s what our community of 1000+
            clients has to say about their 4.9-star experience.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Desktop: Show 3 cards */}
          <div className="hidden md:grid grid-cols-3 gap-5">
            {visibleTestimonials.map((testimonial, i) => (
              <motion.div
                key={`${testimonial.name}-${currentIndex}-${i}`}
                className="testimonial-card"
                data-gsap="testimonial"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {/* Quote icon */}
                <Quote
                  size={28}
                  className="mb-4 opacity-15"
                  style={{ color: "var(--color-rose-gold)" }}
                />

                {/* Stars */}
                <div className="star-rating mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                </div>

                {/* Text */}
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-deep-slate-light)" }}
                >
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-light))",
                      color: "white",
                    }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-deep-slate)" }}
                    >
                      {testimonial.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--color-deep-slate-light)" }}
                    >
                      {testimonial.service} · {testimonial.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: Single card with AnimatePresence */}
          <div className="md:hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                className="testimonial-card"
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Quote
                  size={28}
                  className="mb-4 opacity-15"
                  style={{ color: "var(--color-rose-gold)" }}
                />
                <div className="star-rating mb-4">
                  {Array.from({ length: current.rating }).map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-deep-slate-light)" }}
                >
                  &ldquo;{current.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-light))",
                      color: "white",
                    }}
                  >
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "var(--color-deep-slate)" }}>
                      {current.name}
                    </div>
                    <div className="text-xs" style={{ color: "var(--color-deep-slate-light)" }}>
                      {current.service} · {current.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              id="testimonial-prev-btn"
              onClick={prevSlide}
              className="p-3 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
              style={{
                background: "white",
                border: "1px solid var(--color-glass-border)",
                color: "var(--color-deep-slate)",
              }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === currentIndex
                        ? "var(--color-rose-gold)"
                        : "var(--color-glass-border)",
                    transform: i === currentIndex ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              onClick={nextSlide}
              className="p-3 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
              style={{
                background: "white",
                border: "1px solid var(--color-glass-border)",
                color: "var(--color-deep-slate)",
              }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
