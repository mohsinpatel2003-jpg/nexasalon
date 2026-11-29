"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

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
    service: "Makeup, Haircut & Spa",
    rating: 5,
    text: "Best salon in Silvassa — exceptional service at very reasonable prices. The owner is deeply knowledgeable and welcoming.",
    date: "Google Verified Review",
  },
  {
    name: "Namrata Pawar",
    service: "Hair Spa & Haircut",
    rating: 5,
    text: "Really pleased with my hair spa and haircut results. The salon has such a kind, calm, and relaxing atmosphere. Highly recommend!",
    date: "Google Verified Review",
  },
  {
    name: "Muskaan Alam Shaikh",
    service: "Acrylic Nails",
    rating: 5,
    text: "The nail extensions were done so neatly and look gorgeous. Throughout the session the team was friendly, attentive, and genuine.",
    date: "Google Verified Review",
  },
  {
    name: "Priya Sharma",
    service: "Hair Rebonding",
    rating: 5,
    text: "I've tried many salons, but Nexa is on another level. My rebonding lasted 7 months and my hair felt healthier than before.",
    date: "March 2026",
  },
  {
    name: "Sneha Patel",
    service: "Bridal Spa Package",
    rating: 5,
    text: "My pre-wedding experience at Nexa was magical. From the aromatherapy ritual to the bridal facial, my skin was glowing on my wedding day.",
    date: "February 2026",
  },
  {
    name: "Kavita Desai",
    service: "Gel Nail Art",
    rating: 5,
    text: "The nail art here is true artistry. I got a custom floral design for my engagement and it lasted three full weeks without chipping.",
    date: "January 2026",
  },
  {
    name: "Anjali Mehta",
    service: "Balayage Highlights",
    rating: 5,
    text: "Finally found a colorist who understands dimension and seamless blending. Worth every rupee.",
    date: "April 2026",
  },
  {
    name: "Ritu Agarwal",
    service: "Gold Facial",
    rating: 5,
    text: "I get the Gold Facial every month and the improvement in my skin texture is remarkable. My favorite monthly self-care ritual.",
    date: "March 2026",
  },
  {
    name: "Meera Joshi",
    service: "Keratin Treatment",
    rating: 5,
    text: "Living with humidity, frizz was my biggest challenge. After my keratin treatment at Nexa, my hair stays smooth effortlessly every morning.",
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

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const current = testimonials[currentIndex];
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
            <span style={{ color: "var(--color-rose-gold)" }}>Silvassa</span>
          </h2>
          <div className="divider-rose mx-auto" data-gsap="divider" />
          <p
            className="mt-4 text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            Here&apos;s what our community of 1,000+ clients has to say about their
            4.9-star experience at Nexa Beauty Salon.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          {/* Desktop: 3 cards */}
          <div className="hidden md:grid grid-cols-3 gap-5" aria-live="polite">
            {visibleTestimonials.map((testimonial, i) => (
              <motion.div
                key={`${testimonial.name}-${currentIndex}-${i}`}
                className="testimonial-card flex flex-col"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.45,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <Quote
                  size={28}
                  className="mb-4 opacity-20"
                  style={{ color: "var(--color-rose-gold)" }}
                />

                <div className="star-rating mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                </div>

                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--color-deep-slate-light)" }}
                >
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-dark))",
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

          {/* Mobile: Single card */}
          <div className="md:hidden" aria-live="polite">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                className="testimonial-card"
                custom={direction}
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -50 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Quote
                  size={28}
                  className="mb-4 opacity-20"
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
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-dark))",
                      color: "white",
                    }}
                  >
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-deep-slate)" }}
                    >
                      {current.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--color-deep-slate-light)" }}
                    >
                      {current.service} · {current.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Accessible Navigation Controls */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              id="testimonial-prev-btn"
              onClick={prevSlide}
              className="p-3 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm cursor-pointer"
              style={{
                background: "white",
                border: "1px solid var(--color-glass-border)",
                color: "var(--color-deep-slate)",
              }}
              aria-label="Previous testimonial"
              type="button"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className="p-1.5 flex items-center justify-center cursor-pointer"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === currentIndex ? "true" : undefined}
                  type="button"
                >
                  <span
                    className="block w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      background:
                        i === currentIndex
                          ? "var(--color-rose-gold)"
                          : "var(--color-glass-border)",
                      transform: i === currentIndex ? "scale(1.25)" : "scale(1)",
                    }}
                  />
                </button>
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              onClick={nextSlide}
              className="p-3 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm cursor-pointer"
              style={{
                background: "white",
                border: "1px solid var(--color-glass-border)",
                color: "var(--color-deep-slate)",
              }}
              aria-label="Next testimonial"
              type="button"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
