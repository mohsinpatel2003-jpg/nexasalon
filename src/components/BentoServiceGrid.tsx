"use client";

import { useState } from "react";
import {
  Scissors,
  Palette,
  Sparkles,
  Heart,
  Gem,
  Crown,
  Flower2,
} from "lucide-react";
import ServiceDetailModal, { type ServiceDetail } from "./ServiceDetailModal";

/**
 * BentoServiceGrid — Bento Grid 2.0 Architecture (Revised)
 * 
 * Uses CSS Grid with explicit row/column placement for predictable layout.
 * Includes interactive "Learn More" buttons that trigger detailed service modals
 * with full menu pricing integrated inside.
 */

const services: ServiceDetail[] = [
  {
    title: "Hair Rebonding & Smoothening",
    description:
      "Experience the pinnacle of hair transformation. Our signature structural rebonding technique delivers silk-straight, mirror-finish hair that remains flawless for up to 8 months. We utilize state-of-the-art formulas meticulously calibrated to preserve your hair's internal integrity.",
    priceRange: "₹999 – ₹6,499",
    icon: Scissors,
    tag: "Signature Service",
    gridArea: "span 1 / span 5",
    fullDetails: {
      duration: "60 – 150 Minutes",
      process: "The journey begins with a comprehensive structural analysis of your hair cortex. We then carefully relax the natural bonds using premium, imported solutions. Finally, thermal restructuring is performed to lock in a perfectly straight, glass-like smoothness that moves naturally.",
      benefits: [
        "Flawless, perfectly straight hair resilient to humidity",
        "Significantly reduces daily styling and maintenance time",
        "Formulated to enhance mirror-like shine and deep softness",
        "Custom-blended solutions ensure zero damage to fragile textures",
      ],
    },
    menuSections: [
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
    title: "Color & Highlights (3-Dimensional)",
    description:
      "True professional coloring is an art form that creates a dynamic, three-dimensional spectrum. We formulate your bespoke color to deliver three distinct effects: a rich primary base, an eye-catching, luminous highlight activated by outdoor sunlight, and a seamless, natural undertone that feels inherently yours.",
    priceRange: "₹899 – ₹3,499",
    icon: Palette,
    gridArea: "span 1 / span 7",
    fullDetails: {
      duration: "45 – 180 Minutes",
      process: "Our master colorists architect a custom 3D blend tailored to your complexion. The application involves laying a rich base, hand-painting sun-activated highlights via advanced balayage techniques, and sealing the hair with a high-gloss toner for a multi-faceted, luxurious finish.",
      benefits: [
        "Delivers 3 distinct dimensions: Rich Base, Sunlight Highlight, and Natural Undertone",
        "Utilizes ammonia-free, premium Italian color systems for supreme scalp and hair health",
        "Expertly matched to complement and elevate your exact skin tone",
        "Engineered with fade-resistant technology for long-lasting vibrancy",
      ],
    },
    menuSections: [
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
    title: "Hydrating Facials & Aesthetics",
    description:
      "Elevate your skincare regimen with clinical-grade hydration. Our signature treatments, including the 24K Gold and Vitamin C Brightening facials, deeply purify while restoring a luminous, recharged, and youthful complexion.",
    priceRange: "₹699 – ₹2,499",
    icon: Sparkles,
    tag: "Client Favorite",
    gridArea: "span 1 / span 4",
    fullDetails: {
      duration: "30 – 75 Minutes",
      process: "A multi-stage sensory and clinical ritual. It involves precise steam extraction, gentle enzymatic peeling, and the dermal infusion of highly concentrated serums. The treatment culminates in a specialized lymphatic drainage massage to lift, sculpt, and depuff the facial contours.",
      benefits: [
        "Delivers an instant, visible boost in skin hydration and cellular plumpness",
        "Effectively clears congested pores and gently resurfaces dead skin cells",
        "Targeted lymphatic massage reduces facial puffiness and promotes circulation",
        "Restores a deeply nourished, youthful, and radiant glow",
      ],
    },
    menuSections: [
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
    title: "Bridal Spa & Wellness Rituals",
    description:
      "A comprehensive pre-wedding transformation designed for absolute perfection. Experience full-body polishing, detoxifying wraps, and deep aromatherapy—curated to ensure you radiate confidence and elegance on your most important day.",
    priceRange: "₹2,499 – ₹9,999",
    icon: Crown,
    tag: "Premium Package",
    gridArea: "span 1 / span 4",
    fullDetails: {
      duration: "90 – 240 Minutes",
      process: "An immersive, head-to-toe restorative experience. The ritual commences with a mineral-rich sea-salt body polish, followed by a thermal mud detox wrap and a deep-tissue aromatherapy massage. It culminates in our highly sought-after Signature Bridal Glow Facial.",
      benefits: [
        "Provides full-body skin exfoliation resulting in unparalleled softness",
        "Induces deep physiological relaxation to alleviate pre-wedding stress",
        "Stimulates blood circulation for an authentic, all-over natural bridal glow",
        "Includes a private consultation to tailor the entire experience to your needs",
      ],
    },
    menuSections: [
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
    title: "Hair Care & Restorative Therapies",
    description:
      "Professional restorative therapies that repair, strengthen, and rejuvenate your hair from root to tip. From protein reconstruction to scalp detox, these treatments maintain healthy, beautiful hair between transformations.",
    priceRange: "₹999 – ₹2,499",
    icon: Heart,
    gridArea: "span 1 / span 4",
    fullDetails: {
      duration: "45 – 90 Minutes",
      process: "The hair is first analyzed for damage level and porosity. A targeted treatment is selected — from deep protein reconstruction to collagen infusion — and applied with gentle heat activation. The session concludes with a scalp massage and protective sealing for lasting results.",
      benefits: [
        "Repairs and strengthens weak, damaged, or chemically treated hair",
        "Deep scalp cleansing promotes healthier hair growth",
        "Restores natural shine and softness to dry, frizzy hair",
        "Creates a protective barrier against environmental damage",
      ],
    },
    menuSections: [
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
    title: "Gel & Acrylic Nail Artistry",
    description:
      "Showcase your personal style through precision nail architecture. From classic French tips to elaborate 3D embellishments, our certified technicians craft miniature, durable masterpieces on every finger.",
    priceRange: "₹499 – ₹899",
    icon: Gem,
    gridArea: "span 1 / span 6",
    fullDetails: {
      duration: "30 – 50 Minutes",
      process: "The natural nail is carefully prepped, shaped, and buffed to ensure longevity. Depending on your preference, architectural acrylic extensions are sculpted, or premium gel is applied directly. Our artists hand-paint the design and cure it under a professional LED system for a diamond-hard finish.",
      benefits: [
        "Guarantees a flawless, chip-resistant finish lasting 3 to 4 weeks",
        "Offers limitless customization including 3D art, chrome, and ombre techniques",
        "Provides a protective layer that strengthens natural nails and prevents breakage",
        "Exclusively utilizes premium, non-toxic, and highly durable gel formulations",
      ],
    },
    menuSections: [
      {
        heading: "Nails & Beauty Finishers",
        items: [
          { name: "Nexa Luxe Gel Manicure", duration: "50 min", price: "₹899", description: "Premium gel nail treatment.", benefit: "Gives a neat, stylish hand finish." },
          { name: "Express Manicure", duration: "30 min", price: "₹499", description: "Quick nail clean-up.", benefit: "Quick clean-up for fresh hands." },
          { name: "Signature Pedicure", duration: "45 min", price: "₹799", description: "Foot care treatment.", benefit: "Makes feet look clean and well cared for." },
        ],
      },
    ],
  },
  {
    title: "Cut, Styling & Makeup",
    description:
      "Whether for a high-profile event or your dream wedding, our elite artists deliver precision cuts, polished styling, and flawless high-definition makeup using luxury brands like MAC, Huda Beauty, and Charlotte Tilbury.",
    priceRange: "₹399 – ₹6,999",
    icon: Flower2,
    tag: "Bridal & Events",
    gridArea: "span 1 / span 6",
    fullDetails: {
      duration: "25 – 180 Minutes",
      process: "The session begins with a personalized consultation. For cuts, we analyze your face shape and lifestyle. For makeup, meticulous skin prep and priming ensures a perfect canvas. Our artists apply professional-grade cosmetics to contour, highlight, and craft your requested aesthetic.",
      benefits: [
        "Professional precision cuts tailored to your face shape and personal style",
        "Flawless, high-definition makeup engineered for flash photography",
        "Long-lasting, sweat-proof, and tear-resistant makeup application",
        "Includes hairstyling and complete look coordination for events",
      ],
    },
    menuSections: [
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
        heading: "Makeup",
        items: [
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

export default function BentoServiceGrid() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const openModal = (service: ServiceDetail) => {
    setSelectedService(service);
  };

  const triggerBooking = () => {
    // We can dispatch a custom event or let the page handle it via a global state.
    // For simplicity, we'll find the main book button and click it to trigger the main modal.
    document.getElementById("navbar-book-btn")?.click();
  };

  return (
    <section id="services" className="section-padding gradient-mesh">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16" data-gsap="section-heading">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-rose-gold)" }}
          >
            Our Expertise
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Curated{" "}
            <span style={{ color: "var(--color-rose-gold)" }}>
              Beauty
            </span>{" "}
            Services
          </h2>
          <div className="divider-rose mx-auto" data-gsap="divider" />
          <p
            className="mt-4 text-base md:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--color-deep-slate-light)" }}
          >
            Every service at Nexa is a carefully orchestrated experience — from the
            premium products we use to the expert hands that deliver them. Click any service to explore the full menu.
          </p>
        </div>

        {/* Bento Grid — Explicit 12-column placement */}
        <div
          className="bento-grid-explicit"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "clamp(12px, 2vw, 20px)",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="bento-card"
              data-gsap="bento-card"
              style={{
                gridColumn: service.gridArea ? service.gridArea.split(" / ")[1] : undefined,
              }}
            >
              {/* Tag Badge */}
              {service.tag && (
                <span
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    background: "rgba(183, 110, 121, 0.1)",
                    color: "var(--color-rose-gold)",
                  }}
                >
                  {service.tag}
                </span>
              )}

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: "linear-gradient(135deg, rgba(183,110,121,0.08), rgba(224,191,184,0.08))",
                  color: "var(--color-rose-gold)",
                }}
              >
                <service.icon size={22} strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3
                className="text-xl md:text-2xl font-semibold mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-deep-slate)",
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "var(--color-deep-slate-light)" }}
              >
                {service.description}
              </p>

              {/* Price Range & Learn More CTA */}
              <div className="mt-auto flex items-center justify-between">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--color-rose-gold)" }}
                >
                  {service.priceRange}
                </span>
                <button
                  className="text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer bento-learn-more transition-all duration-200 active:scale-95"
                  style={{
                    background: "var(--color-cream)",
                    color: "var(--color-deep-slate)",
                    border: "1px solid var(--color-glass-border)",
                  }}
                  onClick={() => openModal(service)}
                  type="button"
                >
                  View Menu →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        service={selectedService}
        onBookNow={triggerBooking}
      />
    </section>
  );
}
