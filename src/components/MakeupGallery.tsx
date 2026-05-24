"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, Camera, X } from "lucide-react";
import Image from "next/image";

/**
 * MakeupGallery — Curated Portfolio Preview
 *
 * Displays a curated 5-image masonry grid of real portfolio work.
 * Uses Next.js Image for optimized loading and LCP performance.
 * Acts as a teaser that funnels users to the complete Google Photos album.
 */

const galleryImages = [
  {
    src: "/images/gallery-bridal.jpg",
    alt: "Bridal Makeup by Nexa Salon — Silvassa",
    label: "Bridal Glam",
    className: "col-span-2 row-span-2",
    albumLink: "https://photos.app.goo.gl/qaJBKHYAwDJ474y88",
  },
  {
    src: "/images/gallery-evening.jpg",
    alt: "Evening Party Makeup & Glam — Nexa Salon",
    label: "Evening Glam",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/uYCgxPNCmbE1Lvuu5",
  },
  {
    src: "/images/gallery-cocktail.jpg",
    alt: "Cocktail Hair & Makeup Styling — Nexa Salon",
    label: "Cocktail Styling",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/uYCgxPNCmbE1Lvuu5",
  },
  {
    src: "/images/gallery-festive.jpg",
    alt: "Haldi & Festive Glam — Nexa Salon Silvassa",
    label: "Festive Glam",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/6k8bmygjQcP53TMm7",
  },
  {
    src: "/images/gallery-group.jpg",
    alt: "Bridesmaids & Group Makeover — Nexa Salon",
    label: "Group Makeovers",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/HUZdGrub2AKoWuFe8",
  },
  {
    src: "/images/gallery-hair.png",
    alt: "Hair Smoothening & Keratin Result — Nexa Salon",
    label: "Hair Transformation",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5",
  },
  {
    src: "/images/gallery-balayage.png",
    alt: "Balayage Highlights — Nexa Beauty Salon Silvassa",
    label: "Balayage Colour",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5",
  },
  {
    src: "/images/gallery-nails.png",
    alt: "Gel Nail Art — Nexa Beauty Salon Silvassa",
    label: "Nail Artistry",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5",
  },
  {
    src: "/images/gallery-facial.png",
    alt: "Gold Facial Treatment — Nexa Salon",
    label: "Gold Facial",
    className: "col-span-2 row-span-1",
    albumLink: "https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5",
  },
];

export default function MakeupGallery() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; label: string; albumLink?: string } | null>(null);

  const clientLookbooks = [
    {
      title: "Bridal Prep & BTS",
      photosCount: "25 Photos",
      link: "https://photos.app.goo.gl/qaJBKHYAwDJ474y88",
      description: "Behind-the-scenes of bridal hair & makeup preparation",
      tag: "Bridal Prep",
      coverImage: "/images/gallery-bridal.jpg"
    },
    {
      title: "Haldi & Festive Glam",
      photosCount: "20 Photos",
      link: "https://photos.app.goo.gl/6k8bmygjQcP53TMm7",
      description: "Traditional Haldi makeovers and outdoor festive styling",
      tag: "Haldi / Festive",
      coverImage: "/images/gallery-festive.jpg"
    },
    {
      title: "Party & Evening Saree Glam",
      photosCount: "24 Photos",
      link: "https://photos.app.goo.gl/uYCgxPNCmbE1Lvuu5",
      description: "Elegant evening makeup and cocktail styling lookbook",
      tag: "Party / Evening",
      coverImage: "/images/gallery-evening.jpg"
    },
    {
      title: "Reception & Engagement Lookbook",
      photosCount: "24 Photos",
      link: "https://photos.app.goo.gl/22kGtAgNxPAqMJv2A",
      description: "Flawless reception makeup and georgette saree styling",
      tag: "Reception",
      coverImage: "/images/gallery-cocktail.jpg"
    },
    {
      title: "Sangeet & Party Styling",
      photosCount: "15 Photos",
      link: "https://photos.app.goo.gl/HUZdGrub2AKoWuFe8",
      description: "Glamorous party looks and intricate sangeet hairstyles",
      tag: "Sangeet",
      coverImage: "/images/gallery-group.jpg"
    }
  ];

  return (
    <section id="gallery" className="section-padding overflow-hidden bg-white">
      <div className="container-luxury">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-xl" data-gsap="section-heading">
            <span
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
              style={{ color: "var(--color-rose-gold)" }}
            >
              Our Artistry
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
            >
              Real{" "}
              <span className="italic" style={{ color: "var(--color-rose-gold)" }}>Transformations</span>
            </h2>
            <div className="divider-rose" data-gsap="divider" />
            <p
              className="mt-6 text-base md:text-lg"
              style={{ color: "var(--color-deep-slate-light)" }}
            >
              A glimpse into our signature work — from flawless bridal finishes to stunning
              hair colour transformations. Every result shown is real, unfiltered, and done
              right here at Nexa Salon, Silvassa.
            </p>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex flex-col gap-3" data-gsap="fade-up">
            <a
              href="https://photos.app.goo.gl/T7224WHkmKXQXCE2A"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold shadow-lg shadow-rose-900/20"
            >
              View Bridal Portfolio <ExternalLink size={16} />
            </a>
            <a
              href="https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm"
            >
              Makeup Transformations (48) <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Masonry-Style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[180px] md:auto-rows-[240px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${img.className}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08, duration: 0.7, ease: "easeOut" }}
              onClick={() => setSelectedImage(img)}
            >
              {/* Image — Next.js optimized */}
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                loading={index === 0 ? "eager" : "lazy"}
              />

              {/* Hover Overlay with label */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <div className="flex items-center gap-2 text-white">
                  <Camera size={14} className="opacity-80" />
                  <span className="text-sm font-semibold">{img.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 flex flex-col gap-4 md:hidden" data-gsap="fade-up">
          <a
            href="https://photos.app.goo.gl/T7224WHkmKXQXCE2A"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full inline-flex items-center justify-center gap-2 px-6 py-4 font-semibold shadow-lg shadow-rose-900/20"
          >
            View Bridal Portfolio <ArrowRight size={18} />
          </a>
          <a
            href="https://photos.app.goo.gl/Dn2NYoWCm5NxrPGz5"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full inline-flex items-center justify-center gap-2 px-6 py-4"
          >
            Makeup Transformations (48) <ArrowRight size={18} />
          </a>
        </div>

        {/* Complete Client Lookbooks Section */}
        <div className="mt-16 md:mt-24 border-t border-slate-100 pt-16" data-gsap="lookbooks">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span
              className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--color-rose-gold)" }}
            >
              Browse Complete Shoots
            </span>
            <h3
              className="text-2xl md:text-3xl font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
            >
              Real Client Lookbooks
            </h3>
            <p className="text-xs md:text-sm" style={{ color: "var(--color-deep-slate-light)" }}>
              Explore the full high-resolution shoots of our real clients directly in Google Photos. Click any card below to open the complete album.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {clientLookbooks.map((album, idx) => (
              <motion.a
                key={idx}
                href={album.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-slate-50 hover:bg-white rounded-3xl p-4 border border-slate-100/80 hover:border-rose-200 shadow-sm hover:shadow-xl hover:shadow-rose-900/5 transition-all duration-500 flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
              >
                <div>
                  {/* Card Thumbnail / Cover */}
                  <div className="relative w-full h-36 rounded-2xl overflow-hidden mb-4 bg-slate-200">
                    <Image
                      src={album.coverImage}
                      alt={album.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 20vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white border border-white/10">
                        {album.tag}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2 px-1">
                    <span className="text-xs font-semibold text-rose-500/80 uppercase tracking-wider">
                      Lookbook
                    </span>
                    <span className="text-[10px] font-medium text-slate-400">
                      {album.photosCount}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold group-hover:text-rose-600 transition-colors mb-1.5 line-clamp-1 px-1" style={{ color: "var(--color-deep-slate)" }}>
                    {album.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 px-1">
                    {album.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-500 mt-4 px-1 group-hover:translate-x-1 transition-transform">
                  Open Album <ExternalLink size={12} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Authenticity Disclaimer */}
        <motion.div
          className="mt-12 md:mt-16 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-xs md:text-sm italic" style={{ color: "var(--color-deep-slate-light)" }}>
            <span className="font-semibold not-italic" style={{ color: "var(--color-deep-slate)" }}>Authenticity Note:</span> All photos and videos in our portfolio were shot on an iPhone 13. We use absolutely no filters and no editing — every transformation you see is 100% original. Please allow a moment for the media to load fully to experience the true high-resolution quality.
          </p>
        </motion.div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2.5 bg-white/10 rounded-full hover:bg-white/20 z-50 cursor-pointer"
              aria-label="Close fullscreen view"
            >
              <X size={22} />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="relative max-w-4xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Frame */}
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                />
              </div>

              {/* Caption */}
              <div className="text-center text-white px-4 select-none flex flex-col items-center gap-2">
                <h3 className="text-lg md:text-xl font-semibold tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-rose-gold)" }}>
                  {selectedImage.label}
                </h3>
                <p className="text-xs md:text-sm text-white/60 max-w-xl mx-auto">{selectedImage.alt}</p>
                {selectedImage.albumLink && (
                  <a
                    href={selectedImage.albumLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full bg-white/10 hover:bg-white text-white hover:text-rose-950 transition-all duration-300 border border-white/20 hover:border-transparent hover:scale-105"
                  >
                    View Full Transformation Shoot <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
