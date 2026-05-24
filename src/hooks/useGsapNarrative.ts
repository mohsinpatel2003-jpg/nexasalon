"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * useGsapNarrative — Centralized GSAP ScrollTrigger Hook
 * 
 * Orchestrates the "Scrollytelling" narrative across the entire homepage.
 * All animations use transform/opacity exclusively to prevent DOM reflows.
 * Respects prefers-reduced-motion by gracefully degrading animations.
 * 
 * @param containerRef - The root container element to scope all animations
 */
export function useGsapNarrative(containerRef: React.RefObject<HTMLElement | null>) {
  const isReducedMotion = useRef(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    isReducedMotion.current = mediaQuery.matches;

    if (isReducedMotion.current) return; // Skip all GSAP if reduced motion

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Create a GSAP context scoped to the container for clean teardown
    const ctx = gsap.context(() => {
      // ═══════════════════════════════════════════
      // HERO SECTION — Parallax Scale & Fade
      // ═══════════════════════════════════════════
      const heroImage = container.querySelector("[data-gsap='hero-image']");
      const heroContent = container.querySelector("[data-gsap='hero-content']");

      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { scale: 1, opacity: 1 },
          {
            scale: 1.08,
            opacity: 0.7,
            ease: "none",
            scrollTrigger: {
              trigger: heroImage,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      }

      if (heroContent) {
        gsap.fromTo(
          heroContent,
          { y: 0, opacity: 1 },
          {
            y: -60,
            opacity: 0,
            ease: "power2.in",
            scrollTrigger: {
              trigger: heroContent,
              start: "top top",
              end: "40% top",
              scrub: 1,
            },
          }
        );
      }

      // ═══════════════════════════════════════════
      // SECTION HEADINGS — Slide up with fade
      // ═══════════════════════════════════════════
      const sectionHeadings = container.querySelectorAll("[data-gsap='section-heading']");
      sectionHeadings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              end: "top 65%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // ═══════════════════════════════════════════
      // BENTO CARDS — Staggered fade & slide
      // Mathematical sequence: each card delays by 0.08s
      // ═══════════════════════════════════════════
      const bentoCards = container.querySelectorAll("[data-gsap='bento-card']");
      if (bentoCards.length > 0) {
        gsap.fromTo(
          bentoCards,
          { y: 50, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bentoCards[0],
              start: "top 80%",
              end: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // ═══════════════════════════════════════════
      // TESTIMONIAL CARDS — Staggered entrance
      // ═══════════════════════════════════════════
      const testimonials = container.querySelectorAll("[data-gsap='testimonial']");
      if (testimonials.length > 0) {
        gsap.fromTo(
          testimonials,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: testimonials[0],
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // ═══════════════════════════════════════════
      // DECORATIVE DIVIDERS — Scale in from center
      // ═══════════════════════════════════════════
      const dividers = container.querySelectorAll("[data-gsap='divider']");
      dividers.forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: divider,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // ═══════════════════════════════════════════
      // STATS COUNTER — Fade in with slight scale
      // ═══════════════════════════════════════════
      const stats = container.querySelectorAll("[data-gsap='stat']");
      if (stats.length > 0) {
        gsap.fromTo(
          stats,
          { y: 20, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: stats[0],
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // ═══════════════════════════════════════════
      // FOOTER — Subtle rise
      // ═══════════════════════════════════════════
      const footer = container.querySelector("[data-gsap='footer']");
      if (footer) {
        gsap.fromTo(
          footer,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 95%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, container);

    // Cleanup: revert all GSAP animations and kill ScrollTriggers
    return () => {
      ctx.revert();
    };
  }, [containerRef]);
}

/**
 * useGsapFadeIn — Simple fade-in-on-scroll for individual elements
 * Used for generic content blocks that need viewport-triggered reveals
 */
export function useGsapFadeIn(elementRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = elementRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [elementRef]);
}
