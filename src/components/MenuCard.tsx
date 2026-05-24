"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, ChevronRight, Crown, Scissors, Palette, Heart, Gem, Flower2 } from "lucide-react";
import Logo from "./Logo";

/**
 * MenuCard — Full luxury 5-page salon menu with tabbed navigation
 *
 * Features:
 * - 5 categorized pages with smooth animated transitions
 * - Sticky tab bar for easy navigation between menu sections
 * - Premium gold/cream/black styling matching the brand
 * - Highlighted badges: ★ Most Popular, ★ Best Value, ★ Recommended, ★ Signature
 * - Responsive layout for mobile and desktop
 */

/* ─────────── Menu Data ─────────── */

interface MenuItem {
  name: string;
  duration?: string;
  price: string;
  description: string;
  benefit: string;
  badge?: string;
}

interface MenuSection {
  heading: string;
  items: MenuItem[];
}

interface MenuPage {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Star;
  sections: MenuSection[];
}

const menuPages: MenuPage[] = [
  {
    id: "hair-treatments",
    title: "Signature Hair Treatments",
    subtitle: "Premium smoothing, repair & transformation rituals",
    icon: Crown,
    sections: [
      {
        heading: "Signature Treatments",
        items: [
          { name: "Nexa Nanoplastia Silk Treatment", duration: "150 min", price: "₹6,499", description: "Deep smoothing treatment for silky, glossy, naturally flowing hair.", benefit: "Reduces frizz and gives long-lasting soft finish." },
          { name: "Nexa Luxe Keratin Therapy", duration: "120 min", price: "₹3,999", description: "Advanced frizz control with a polished premium salon look.", benefit: "Makes hair smoother, shinier, and easier to manage." },
          { name: "Nexa Hair Botox Renewal", duration: "90 min", price: "₹3,199", description: "Deep repair therapy for damaged hair, shine, softness, and strength.", benefit: "Restores weak hair and improves texture.", badge: "Most Popular" },
          { name: "Nexa Signature Hair Spa", duration: "60 min", price: "₹999", description: "Hydration and nourishment for soft, healthy-looking hair.", benefit: "Refreshes dry hair and improves softness.", badge: "Best Value" },
          { name: "Nexa Smoothening Treatment", duration: "150 min", price: "₹4,999", description: "Professional smoothing service for sleek and frizz-free hair.", benefit: "Gives a neat, controlled, elegant finish." },
          { name: "Nexa Protein Repair Therapy", duration: "75 min", price: "₹1,799", description: "Strengthens weak hair and helps reduce breakage and dryness.", benefit: "Supports damaged hair and improves resilience." },
        ],
      },
      {
        heading: "Premium Packages",
        items: [
          { name: "Deluxe Rejuvenation", duration: "90 min", price: "₹2,499", description: "Hair spa + finish for instant refresh.", benefit: "Quick improvement in shine and feel." },
          { name: "Luxe Transformation", duration: "150 min", price: "₹4,999", description: "Keratin + haircut + finish.", benefit: "Complete transformation with strong value.", badge: "Recommended" },
          { name: "Ultimate Bridal Prep", duration: "240 min", price: "₹9,999", description: "Complete beauty preparation for special occasions.", benefit: "Full premium care for big events." },
        ],
      },
    ],
  },
  {
    id: "hair-colour",
    title: "Hair Colour Transformations",
    subtitle: "Modern colour artistry for visible transformation",
    icon: Palette,
    sections: [
      {
        heading: "Colour Creations",
        items: [
          { name: "Nexa Balayage Colour Art", duration: "180 min", price: "₹3,499", description: "Hand-painted colour for natural depth and dimension.", benefit: "Gives a modern, soft luxury look." },
          { name: "Nexa Ombre Colour Transformation", duration: "150 min", price: "₹2,799", description: "Beautiful blended colour transition for a stylish finish.", benefit: "Adds style without looking too heavy." },
          { name: "Nexa Global Hair Colour", duration: "120 min", price: "₹2,499", description: "All-over colour transformation using professional products.", benefit: "Gives fresh, even, polished colour." },
          { name: "Nexa Signature Hair Highlights", duration: "90–150 min", price: "₹1,999 / ₹3,499", description: "Brightens the face and adds depth and style.", benefit: "Makes the hair look more expensive and lively." },
          { name: "Nexa Colour Gloss Finish", duration: "60 min", price: "₹899", description: "Adds shine, tone correction, and polish.", benefit: "Refreshes dull colour and improves glow." },
          { name: "Nexa Root Touch-Up", duration: "45 min", price: "₹999", description: "Covers regrowth with a neat, natural finish.", benefit: "Keeps hair looking maintained and clean." },
          { name: "Colour Correction", duration: "By consultation", price: "On consultation", description: "For uneven, patchy, or previously damaged colour.", benefit: "Fixes difficult colour problems professionally." },
        ],
      },
    ],
  },
  {
    id: "hair-care",
    title: "Hair Care & Restorative",
    subtitle: "Therapies for healthy, strong & beautiful hair",
    icon: Heart,
    sections: [
      {
        heading: "Restorative Therapies",
        items: [
          { name: "Nexa Reconstruct Protein Therapy", duration: "60–90 min", price: "₹1,799", description: "Repairs weakness, improves strength, and reduces breakage.", benefit: "Helps damaged hair become stronger again." },
          { name: "Nexa Scalp Renewal Detox", duration: "45 min", price: "₹999", description: "Deep scalp cleansing and massage for freshness and balance.", benefit: "Keeps scalp healthier and cleaner." },
          { name: "Keratin Express Boost", duration: "45 min", price: "₹1,399", description: "Quick shine and smoothness boost before events or outings.", benefit: "Gives a fast polished look in less time." },
          { name: "Collagen Repair Ritual", duration: "75 min", price: "₹1,999", description: "Intensive restoration for dry, damaged, or chemically treated hair.", benefit: "Improves softness and repair quality." },
          { name: "Nexa Deep Nourishment Hair Spa", duration: "60 min", price: "₹1,199", description: "Rich hydration therapy for softness and healthy shine.", benefit: "Makes dry hair smoother and more manageable." },
          { name: "Anti-Dandruff Scalp Therapy", duration: "45 min", price: "₹999", description: "Helps reduce flakes, irritation, and scalp dryness.", benefit: "Supports a cleaner and more comfortable scalp." },
        ],
      },
      {
        heading: "Membership Plan",
        items: [
          { name: "Nexa Care Membership", duration: "Monthly", price: "₹2,499 / month", description: "Includes 2 restorative treatments + product discount + priority booking.", benefit: "Helps maintain healthy hair regularly and saves money over time." },
        ],
      },
    ],
  },
  {
    id: "face-services",
    title: "Face Services",
    subtitle: "Glowing, luxurious & refreshing facial treatments",
    icon: Sparkles,
    sections: [
      {
        heading: "Signature Facials",
        items: [
          { name: "Nexa Whitening Glow Facial", duration: "75 min", price: "₹2,499", description: "Deep glow facial for brighter, smoother, radiant-looking skin.", benefit: "Improves glow and gives a polished premium skin finish.", badge: "Signature" },
          { name: "Nexa Gold Radiance Facial", duration: "70 min", price: "₹1,999", description: "Luxury glow facial with a rich premium finish.", benefit: "Improves brightness and elegance in the skin." },
          { name: "Nexa Hydra Boost Facial", duration: "60 min", price: "₹1,599", description: "Deep hydration treatment for moisture, softness, and brightness.", benefit: "Helps dry skin look fresh and healthy.", badge: "Most Popular" },
          { name: "Nexa Vitamin C Brightening Facial", duration: "55 min", price: "₹1,299", description: "Helps reduce dullness and improve glow and even tone.", benefit: "Makes the face look fresher and more radiant." },
          { name: "Nexa Acne Control Facial", duration: "60 min", price: "₹1,399", description: "Deep cleansing facial to help manage breakouts and clogged pores.", benefit: "Supports clearer and cleaner-looking skin." },
          { name: "Nexa Skin Detox Facial", duration: "50 min", price: "₹999", description: "Purifies and refreshes tired skin for a healthy look.", benefit: "Removes the tired, dull appearance from the skin." },
          { name: "Nexa Express Glow Facial", duration: "30 min", price: "₹699", description: "Quick glow treatment before events, meetings, or outings.", benefit: "Gives fast freshness and instant brightness." },
        ],
      },
      {
        heading: "Facial Boosters",
        items: [
          { name: "Collagen Mask Boost", price: "+₹299", description: "Add-on collagen treatment.", benefit: "Adds extra firmness and softness." },
          { name: "Under-Eye Brightening Patch", price: "+₹199", description: "Targeted under-eye care.", benefit: "Helps the under-eye area look fresher." },
          { name: "Gold Mask Upgrade", price: "+₹399", description: "Premium gold treatment upgrade.", benefit: "Creates a more premium glow treatment." },
          { name: "Vitamin C Ampoule", price: "+₹299", description: "Concentrated brightening booster.", benefit: "Boosts brightness and skin freshness." },
        ],
      },
    ],
  },
  {
    id: "styling-nails",
    title: "Cut, Styling, Nails & More",
    subtitle: "Final luxury finishing touches",
    icon: Scissors,
    sections: [
      {
        heading: "Cut & Styling",
        items: [
          { name: "Nexa Signature Precision Cut", duration: "75 min", price: "₹499", description: "Includes Hair Wash, Blow Dry & Styling.", benefit: "Professional haircut finish that suits your face shape and style.", badge: "Most Recommended" },
          { name: "Nexa Red Carpet Blowout", duration: "60 min", price: "₹999", description: "Smooth, polished salon blow-dry styling.", benefit: "Makes hair look sleek and well finished." },
          { name: "Nexa Custom Restyle Session", duration: "90 min", price: "₹2,299", description: "For major hair changes and transformation looks.", benefit: "Perfect for customers who want a full new look." },
          { name: "Nexa Event Styling", duration: "60–90 min", price: "₹1,799", description: "Party-ready styling for special occasions.", benefit: "Creates a polished look for events." },
          { name: "Nexa Express Trim & Polish", duration: "25 min", price: "₹399", description: "Quick tidy-up for shape maintenance.", benefit: "Keeps hair neat between full cuts." },
          { name: "Bridal Styling Trial", duration: "120 min", price: "₹2,499", description: "Preview styling for bridal preparation.", benefit: "Helps finalize the bridal look with confidence." },
          { name: "Bridal Styling Package", duration: "Trial + Day of Event", price: "From ₹5,999", description: "Consultation required.", benefit: "Gives complete special-day styling support." },
        ],
      },
      {
        heading: "Nails & Beauty Finishers",
        items: [
          { name: "Nexa Luxe Gel Manicure", duration: "50 min", price: "₹899", description: "Premium gel nail treatment.", benefit: "Gives a neat, stylish hand finish." },
          { name: "Express Manicure", duration: "30 min", price: "₹499", description: "Quick nail clean-up.", benefit: "Quick clean-up for fresh hands." },
          { name: "Signature Pedicure", duration: "45 min", price: "₹799", description: "Foot care treatment.", benefit: "Makes feet look clean and well cared for." },
          { name: "Day Glam Makeup", duration: "60 min", price: "₹2,499", description: "Professional makeup application.", benefit: "Gives a polished look for special outings." },
          { name: "Bridal Makeup", duration: "120–180 min", price: "From ₹6,999", description: "Complete bridal makeup service.", benefit: "Complete makeup for important ceremonies." },
        ],
      },
      {
        heading: "Add-Ons & Quick Enhancements",
        items: [
          { name: "Scalp Massage", duration: "15 min", price: "₹299", description: "Relaxing scalp treatment.", benefit: "Improves comfort and relaxation." },
          { name: "Shine Serum Finish", price: "₹199", description: "Instant smoothness booster.", benefit: "Adds instant smoothness and gloss." },
          { name: "Keratin Booster Shot", price: "₹499", description: "Post-treatment booster.", benefit: "Strengthens the finish of smoothing services." },
          { name: "Premium Product Upgrade", price: "₹199–₹599", description: "Upgrade to premium products.", benefit: "Upgrades the treatment quality." },
          { name: "Express Touch-Up Kit", price: "₹199", description: "Take-home maintenance kit.", benefit: "Helps maintain the look after leaving the salon." },
        ],
      },
    ],
  },
];

/* ─────────── Component ─────────── */

export default function MenuCard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="menu"
      className="section-padding"
      style={{ background: "linear-gradient(180deg, var(--color-warm-white) 0%, var(--color-pearl) 100%)" }}
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-10" data-gsap="section-heading">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-rose-gold)" }}
          >
            Our Menu
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}
          >
            Luxury • Care • <span style={{ color: "var(--color-rose-gold)" }}>Transformation</span>
          </h2>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            Explore our complete collection of premium salon services, carefully curated for your beauty and well-being.
          </p>
        </div>

        {/* Tab Navigation — Scrollable on mobile */}
        <div className="mb-8 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 min-w-max justify-center pb-2">
            {menuPages.map((page, index) => {
              const Icon = page.icon;
              const isActive = activeTab === index;
              return (
                <button
                  key={page.id}
                  onClick={() => setActiveTab(index)}
                  className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-dark))"
                      : "rgba(183, 110, 121, 0.06)",
                    color: isActive ? "white" : "var(--color-deep-slate-light)",
                    border: isActive ? "none" : "1px solid rgba(183, 110, 121, 0.12)",
                    fontFamily: "var(--font-body)",
                  }}
                  type="button"
                >
                  <Icon size={16} />
                  {page.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {/* Page Title Banner */}
            <div
              className="rounded-2xl p-6 md:p-8 mb-8 text-center"
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2320 100%)",
              }}
            >
              <div className="flex items-center justify-center mb-2">
                <Logo height="34px" />
              </div>
              <h3
                className="text-xl md:text-2xl font-bold text-white mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {menuPages[activeTab].title}
              </h3>
              <p className="text-sm" style={{ color: "rgba(224,191,184,0.8)" }}>
                {menuPages[activeTab].subtitle}
              </p>
            </div>

            {/* Sections */}
            {menuPages[activeTab].sections.map((section, sIdx) => (
              <div key={sIdx} className="mb-10">
                {/* Section Heading */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-8 h-[2px]"
                    style={{ background: "var(--color-rose-gold)" }}
                  />
                  <h4
                    className="text-lg md:text-xl font-bold uppercase tracking-wide"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-deep-slate)",
                    }}
                  >
                    {section.heading}
                  </h4>
                  <div
                    className="flex-1 h-[1px]"
                    style={{ background: "rgba(183, 110, 121, 0.15)" }}
                  />
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {section.items.map((item, iIdx) => (
                    <motion.div
                      key={iIdx}
                      className="group relative rounded-xl p-4 md:p-5 transition-all duration-300"
                      style={{
                        background: "rgba(255,255,255,0.7)",
                        border: "1px solid rgba(183, 110, 121, 0.08)",
                        backdropFilter: "blur(10px)",
                      }}
                      whileHover={{
                        scale: 1.005,
                        boxShadow: "0 4px 20px rgba(183,110,121,0.08)",
                        borderColor: "rgba(183,110,121,0.2)",
                      }}
                    >
                      <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4">
                        {/* Left: Name + Badge + Description */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <Star
                              size={14}
                              className="shrink-0"
                              style={{ color: "var(--color-rose-gold)" }}
                              fill="var(--color-rose-gold)"
                            />
                            <h5
                              className="text-base font-semibold"
                              style={{
                                fontFamily: "var(--font-display)",
                                color: "var(--color-deep-slate)",
                              }}
                            >
                              {item.name}
                            </h5>
                            {item.badge && (
                              <span
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                                style={{
                                  background: item.badge === "Most Popular" || item.badge === "Signature"
                                    ? "linear-gradient(135deg, var(--color-rose-gold), var(--color-rose-gold-dark))"
                                    : item.badge === "Best Value"
                                    ? "linear-gradient(135deg, #2d8a4e, #1a6b37)"
                                    : "linear-gradient(135deg, #1a1a1a, #333)",
                                  color: "white",
                                }}
                              >
                                ★ {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm mb-1" style={{ color: "var(--color-deep-slate-light)" }}>
                            {item.description}
                          </p>
                          <p className="text-xs italic" style={{ color: "rgba(183, 110, 121, 0.7)" }}>
                            <ChevronRight size={10} className="inline mr-0.5" />
                            {item.benefit}
                          </p>
                        </div>

                        {/* Right: Duration + Price */}
                        <div className="flex items-center gap-3 md:gap-4 md:text-right shrink-0 mt-2 md:mt-0">
                          {item.duration && (
                            <span
                              className="text-xs px-2.5 py-1 rounded-full"
                              style={{
                                background: "rgba(183, 110, 121, 0.06)",
                                color: "var(--color-deep-slate-light)",
                              }}
                            >
                              {item.duration}
                            </span>
                          )}
                          <span
                            className="text-base font-bold whitespace-nowrap"
                            style={{
                              fontFamily: "var(--font-display)",
                              color: "var(--color-deep-slate)",
                            }}
                          >
                            {item.price}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* Page Navigation Dots + Quick Switch */}
            <div className="flex items-center justify-center gap-4 mt-8 pt-6" style={{ borderTop: "1px solid rgba(183,110,121,0.1)" }}>
              <button
                onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
                disabled={activeTab === 0}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer disabled:opacity-30"
                style={{
                  background: "rgba(183, 110, 121, 0.08)",
                  color: "var(--color-rose-gold)",
                  border: "1px solid rgba(183, 110, 121, 0.15)",
                  fontFamily: "var(--font-body)",
                }}
                type="button"
              >
                ← Previous
              </button>

              <div className="flex gap-2">
                {menuPages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      background: activeTab === idx
                        ? "var(--color-rose-gold)"
                        : "rgba(183,110,121,0.2)",
                      transform: activeTab === idx ? "scale(1.3)" : "scale(1)",
                    }}
                    type="button"
                    aria-label={`Go to page ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveTab((prev) => Math.min(menuPages.length - 1, prev + 1))}
                disabled={activeTab === menuPages.length - 1}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer disabled:opacity-30"
                style={{
                  background: "rgba(183, 110, 121, 0.08)",
                  color: "var(--color-rose-gold)",
                  border: "1px solid rgba(183, 110, 121, 0.15)",
                  fontFamily: "var(--font-body)",
                }}
                type="button"
              >
                Next →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
