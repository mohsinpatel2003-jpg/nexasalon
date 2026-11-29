"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * useGsapNarrative — Centralized GSAP ScrollTrigger Hook
 *
 * Orchestrates scroll-triggered reveals while avoiding conflicts with Framer Motion
 * mount transitions or footer visibility.
 */
export function useGsapNarrative(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Subtle hero background depth scale on scroll
      const heroImage = container.querySelector("[data-gsap='hero-image']");
      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { scale: 1, opacity: 1 },
          {
            scale: 1.06,
            opacity: 0.78,
            ease: "none",
            scrollTrigger: {
              trigger: heroImage,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }

      // Section headings slide up
      const sectionHeadings = container.querySelectorAll("[data-gsap='section-heading']");
      sectionHeadings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Bento cards staggered entrance
      const bentoCards = container.querySelectorAll("[data-gsap='bento-card']");
      if (bentoCards.length > 0) {
        gsap.fromTo(
          bentoCards,
          { y: 36, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bentoCards[0],
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Decorative dividers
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
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [containerRef]);
}
