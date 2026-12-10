/**
 * Single Source of Truth — Nexa Beauty Salon Services & Menu Catalog
 *
 * Shared cleanly across Server Components (JSON-LD metadata, sitemap),
 * BentoServiceGrid, ServiceDetailModal, and BookingModal.
 */

export type ServiceIconKey =
  | "scissors"
  | "palette"
  | "sparkles"
  | "crown"
  | "heart"
  | "gem"
  | "flower";

export interface MenuItem {
  name: string;
  duration?: string;
  price: string;
  description: string;
  benefit: string;
  badge?: string;
}

export interface MenuSection {
  heading: string;
  items: MenuItem[];
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  iconKey: ServiceIconKey;
  tag?: string;
  gridSpan: number; // out of 12 on desktop
  fullDetails: {
    duration: string;
    benefits: string[];
    process: string;
  };
  menuSections: MenuSection[];
}

export interface BookableServiceOption {
  value: string;
  category: string;
  price: string;
  duration: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    id: "hair-rebonding-smoothening",
    title: "Hair Rebonding & Smoothening",
    description:
      "Experience the pinnacle of hair transformation. Our signature structural rebonding and Nanoplastia rituals deliver silk-straight, mirror-finish hair calibrated to preserve your hair's internal integrity.",
    priceRange: "₹999 – ₹6,499",
    iconKey: "scissors",
    tag: "Signature Service",
    gridSpan: 5,
    fullDetails: {
      duration: "60 – 150 Minutes",
      process:
        "Begins with a structural cortex analysis, followed by bond-preserving smoothing solutions and precision thermal sealing for natural movement and lasting shine.",
      benefits: [
        "Flawless, silky-straight hair resilient to humidity",
        "Significantly reduces daily styling and blow-dry time",
        "Formulated to enhance mirror-like shine and deep softness",
        "Custom-blended formulas protect fragile textures",
      ],
    },
    menuSections: [
      {
        heading: "Signature Treatments",
        items: [
          {
            name: "Nexa Nanoplastia Silk Treatment",
            duration: "150 min",
            price: "₹6,499",
            description: "Deep smoothing treatment for silky, glossy, naturally flowing hair.",
            benefit: "Reduces frizz and gives long-lasting soft finish.",
          },
          {
            name: "Nexa Structural Hair Rebonding",
            duration: "150 min",
            price: "₹4,499",
            description: "Precision structural rebonding for sleek, mirror-straight transformation.",
            benefit: "Humidity-resilient smoothness lasting up to 8 months.",
            badge: "Signature",
          },
          {
            name: "Nexa Smoothening Treatment",
            duration: "150 min",
            price: "₹4,999",
            description: "Professional smoothing service for sleek and frizz-free hair.",
            benefit: "Gives a neat, controlled, elegant finish.",
          },
          {
            name: "Nexa Luxe Keratin Therapy",
            duration: "120 min",
            price: "₹3,999",
            description: "Advanced frizz control with a polished premium salon look.",
            benefit: "Makes hair smoother, shinier, and easier to manage.",
          },
          {
            name: "Nexa Hair Botox Renewal",
            duration: "90 min",
            price: "₹3,199",
            description: "Deep repair therapy for damaged hair, shine, softness, and strength.",
            benefit: "Restores weak hair and improves texture.",
            badge: "Most Popular",
          },
          {
            name: "Nexa Protein Repair Therapy",
            duration: "75 min",
            price: "₹1,799",
            description: "Strengthens weak hair and helps reduce breakage and dryness.",
            benefit: "Supports damaged hair and improves resilience.",
          },
          {
            name: "Nexa Signature Hair Spa",
            duration: "60 min",
            price: "₹999",
            description: "Hydration and nourishment for soft, healthy-looking hair.",
            benefit: "Refreshes dry hair and improves softness.",
            badge: "Best Value",
          },
        ],
      },
    ],
  },
  {
    id: "color-highlights-3d",
    title: "Pure Natural & Vegan Hair Colour",
    description:
      "Luminous, three-dimensional colour crafted with 100% pure natural and vegan pigments — without using a single drop of bleach. Enjoy rich balayage, sun-lit highlights, and global colour with zero harsh damage.",
    priceRange: "₹899 – ₹3,499",
    iconKey: "palette",
    tag: "0% Bleach · 100% Vegan",
    gridSpan: 7,
    fullDetails: {
      duration: "45 – 180 Minutes",
      process:
        "Our colour specialists formulate a custom botanical, 100% vegan and bleach-free colour blend tailored to your complexion — lifting and depositing multi-dimensional tones gently while sealing cuticles with a nourishing plant gloss.",
      benefits: [
        "100% bleach-free process — not a single drop of bleach touches your hair",
        "Pure natural, vegan, and ammonia-free botanical pigments protect scalp & strand strength",
        "Delivers rich base, luminous sunlit highlights, and seamless natural dimension",
        "Long-lasting, fade-resistant vibrancy with mirror-soft finish",
      ],
    },
    menuSections: [
      {
        heading: "Zero-Bleach Vegan Colour Creations",
        items: [
          {
            name: "Nexa Zero-Bleach Vegan Balayage",
            duration: "180 min",
            price: "₹3,499",
            description: "Hand-painted pure natural & vegan balayage — zero bleach, rich dimensional glow.",
            benefit: "Modern, sunlit luxury colour without brittle bleach damage.",
            badge: "Signature",
          },
          {
            name: "Nexa Vegan Ombre Transformation",
            duration: "150 min",
            price: "₹2,799",
            description: "Seamless blended ombre using 100% vegan, bleach-free pigments.",
            benefit: "Adds soft movement and warmth while preserving hair health.",
          },
          {
            name: "Nexa Botanical Global Hair Colour",
            duration: "120 min",
            price: "₹2,499",
            description: "All-over pure natural & vegan colour with rich, even coverage.",
            benefit: "Vibrant, glossy tone without a single drop of bleach or ammonia.",
            badge: "Most Popular",
          },
          {
            name: "Nexa Zero-Bleach Signature Highlights",
            duration: "90–150 min",
            price: "₹1,999 – ₹3,499",
            description: "Face-framing streaks and dimensional highlights crafted without bleach.",
            benefit: "Brightens features while keeping strands silky and intact.",
          },
          {
            name: "Nexa Vegan Root Touch-Up",
            duration: "45 min",
            price: "₹999",
            description: "Gentle botanical regrowth coverage with natural grey blending.",
            benefit: "Scalp-safe vegan upkeep between full colour sessions.",
          },
          {
            name: "Nexa Botanical Colour Gloss",
            duration: "60 min",
            price: "₹899",
            description: "Plant-powered shine glaze and tone refresher.",
            benefit: "Revives dull colour and boosts mirror softness.",
          },
          {
            name: "Damage-Free Colour Correction",
            duration: "By consultation",
            price: "On consultation",
            description: "Gentle bleach-free corrective balancing for uneven or stressed colour.",
            benefit: "Restores harmony while prioritizing hair integrity.",
          },
        ],
      },
    ],
  },
  {
    id: "hydrating-facials-aesthetics",
    title: "Hydrating Facials & Aesthetics",
    description:
      "Elevate your skincare regimen with clinical-grade hydration. Our signature rituals, including 24K Gold Radiance and Vitamin C Brightening facials, deeply purify and restore a luminous glow.",
    priceRange: "₹699 – ₹2,499",
    iconKey: "sparkles",
    tag: "Client Favorite",
    gridSpan: 4,
    fullDetails: {
      duration: "30 – 75 Minutes",
      process:
        "A multi-stage ritual combining gentle enzymatic exfoliation, steam extraction, concentrated serum infusion, and sculpting lymphatic massage.",
      benefits: [
        "Instant, visible boost in skin hydration and plumpness",
        "Clears congested pores and smooths uneven texture",
        "Lymphatic facial massage visibly depuffs and lifts",
        "Leaves skin deeply nourished and photo-ready",
      ],
    },
    menuSections: [
      {
        heading: "Signature Facials",
        items: [
          {
            name: "Nexa Whitening Glow Facial",
            duration: "75 min",
            price: "₹2,499",
            description: "Deep glow facial for brighter, smoother, radiant-looking skin.",
            benefit: "Improves radiance and gives a polished finish.",
            badge: "Signature",
          },
          {
            name: "Nexa Gold Radiance Facial",
            duration: "70 min",
            price: "₹1,999",
            description: "Luxury 24K gold glow ritual with rich hydration.",
            benefit: "Enhances luminosity for weddings and celebrations.",
          },
          {
            name: "Nexa Hydra Boost Facial",
            duration: "60 min",
            price: "₹1,599",
            description: "Deep moisture therapy for softness and elasticity.",
            benefit: "Ideal for dry or dehydrated skin.",
            badge: "Most Popular",
          },
          {
            name: "Nexa Acne Control Facial",
            duration: "60 min",
            price: "₹1,399",
            description: "Deep-cleansing treatment to soothe breakouts and clear pores.",
            benefit: "Supports calmer, clearer complexion.",
          },
          {
            name: "Nexa Vitamin C Brightening Facial",
            duration: "55 min",
            price: "₹1,299",
            description: "Antioxidant brightening to reduce dullness and uneven tone.",
            benefit: "Restores fresh, energized glow.",
          },
          {
            name: "Nexa Skin Detox Facial",
            duration: "50 min",
            price: "₹999",
            description: "Purifying cleanse for tired, stressed skin.",
            benefit: "Removes dullness and environmental buildup.",
          },
          {
            name: "Nexa Express Glow Facial",
            duration: "30 min",
            price: "₹699",
            description: "Quick event-prep radiance boost.",
            benefit: "Fast freshness before outings or meetings.",
          },
        ],
      },
      {
        heading: "Facial Boosters",
        items: [
          {
            name: "Gold Mask Upgrade",
            duration: "Add-on",
            price: "+₹399",
            description: "Luxury gold peel-off upgrade.",
            benefit: "Elevates instant glow and firmness.",
          },
          {
            name: "Collagen Mask Boost",
            duration: "Add-on",
            price: "+₹299",
            description: "Add-on collagen sheet infusion.",
            benefit: "Plumps fine lines and boosts elasticity.",
          },
          {
            name: "Vitamin C Ampoule",
            duration: "Add-on",
            price: "+₹299",
            description: "Concentrated brightening booster.",
            benefit: "Intensifies skin radiance.",
          },
          {
            name: "Under-Eye Brightening Patch",
            duration: "Add-on",
            price: "+₹199",
            description: "Cooling targeted under-eye treatment.",
            benefit: "Refreshes tired eyes and reduces puffiness.",
          },
        ],
      },
    ],
  },
  {
    id: "bridal-spa-wellness",
    title: "Bridal Spa & Wellness Rituals",
    description:
      "A comprehensive pre-wedding transformation curated for perfection. Full-body polishing, detoxifying wraps, and aromatherapy rituals designed so you radiate confidence on your wedding day.",
    priceRange: "₹2,499 – ₹9,999",
    iconKey: "crown",
    tag: "Premium Package",
    gridSpan: 4,
    fullDetails: {
      duration: "90 – 240 Minutes",
      process:
        "Head-to-toe pre-bridal restoration combining sea-salt body polish, calming aromatherapy, and bespoke bridal facial prep.",
      benefits: [
        "Full-body exfoliation for luminous, silky skin",
        "Relieves pre-wedding stress with calming aromatherapy",
        "Boosts natural circulation for an all-over bridal glow",
        "Includes private consultation tailored to your ceremony dates",
      ],
    },
    menuSections: [
      {
        heading: "Premium Packages",
        items: [
          {
            name: "Ultimate Bridal Prep Package",
            duration: "240 min",
            price: "₹9,999",
            description: "Complete head-to-toe beauty preparation for brides.",
            benefit: "Full radiance, hair spa, facial & nail prep for your big day.",
            badge: "Signature",
          },
          {
            name: "Luxe Transformation Package",
            duration: "150 min",
            price: "₹4,999",
            description: "Keratin smoothing + precision haircut + polished blowout.",
            benefit: "Complete hair transformation with high package value.",
            badge: "Recommended",
          },
          {
            name: "Deluxe Rejuvenation Package",
            duration: "90 min",
            price: "₹2,499",
            description: "Nourishing hair spa + luxury finish for instant refresh.",
            benefit: "Quick lift in shine, softness, and mood.",
          },
        ],
      },
    ],
  },
  {
    id: "hair-care-restorative",
    title: "Hair Care & Restorative Therapies",
    description:
      "Clinical restorative therapies that repair, strengthen, and rejuvenate hair from root to tip — from protein reconstruction to soothing scalp detox.",
    priceRange: "₹999 – ₹2,499",
    iconKey: "heart",
    gridSpan: 4,
    fullDetails: {
      duration: "45 – 90 Minutes",
      process:
        "Starts with porosity & scalp assessment, followed by targeted protein or collagen infusion under gentle steam and a calming scalp massage.",
      benefits: [
        "Rebuilds weak, chemically treated, or heat-damaged hair",
        "Deep scalp detox supports healthier growth",
        "Restores soft bounce and mirror shine",
        "Seals cuticles against humid weather",
      ],
    },
    menuSections: [
      {
        heading: "Restorative Therapies",
        items: [
          {
            name: "Collagen Repair Ritual",
            duration: "75 min",
            price: "₹1,999",
            description: "Intensive collagen restoration for dry or chemically treated hair.",
            benefit: "Dramatically improves elasticity and softness.",
          },
          {
            name: "Nexa Reconstruct Protein Therapy",
            duration: "60–90 min",
            price: "₹1,799",
            description: "Rebuilds weak strands and minimizes breakage.",
            benefit: "Makes fragile hair noticeably stronger.",
          },
          {
            name: "Keratin Express Boost",
            duration: "45 min",
            price: "₹1,399",
            description: "Express smoothness and gloss boost before events.",
            benefit: "Polished, frizz-controlled hair in under an hour.",
          },
          {
            name: "Nexa Deep Nourishment Hair Spa",
            duration: "60 min",
            price: "₹1,199",
            description: "Rich moisture mask and relaxing massage.",
            benefit: "Tames dryness and restores combability.",
          },
          {
            name: "Nexa Scalp Renewal Detox",
            duration: "45 min",
            price: "₹999",
            description: "Deep scalp purification for clean balance and comfort.",
            benefit: "Removes product buildup and refreshes roots.",
          },
          {
            name: "Anti-Dandruff Scalp Therapy",
            duration: "45 min",
            price: "₹999",
            description: "Targeted care to soothe flakes, itching, and dryness.",
            benefit: "Promotes a clean, comfortable scalp.",
          },
        ],
      },
      {
        heading: "Membership Plan",
        items: [
          {
            name: "Nexa Care Monthly Membership",
            duration: "Monthly",
            price: "₹2,499 / mo",
            description: "2 restorative treatments + priority booking + product savings.",
            benefit: "Consistent salon care at substantial monthly savings.",
            badge: "Best Value",
          },
        ],
      },
    ],
  },
  {
    id: "gel-acrylic-nail-artistry",
    title: "Gel & Acrylic Nail Artistry",
    description:
      "Express your style through precision nail architecture — from sculpted acrylic extensions and glossy gel manicures to rose-gold chrome and custom 3D bridal nail art.",
    priceRange: "₹499 – ₹1,499",
    iconKey: "gem",
    gridSpan: 6,
    fullDetails: {
      duration: "30 – 75 Minutes",
      process:
        "Precision cuticle care and nail shaping, followed by builder gel, acrylic extension sculpting, or hand-painted art cured under professional LED lamps.",
      benefits: [
        "Chip-resistant, glossy finish lasting 3 to 4 weeks",
        "Custom 3D art, French tips, chrome, and bridal designs",
        "Strengthens natural nails and prevents splitting",
        "Sanitized tools and non-toxic salon formulations",
      ],
    },
    menuSections: [
      {
        heading: "Nails & Extensions",
        items: [
          {
            name: "Acrylic Nail Extensions & Art",
            duration: "75 min",
            price: "₹1,499",
            description: "Sculpted extensions with custom shape and colour finish.",
            benefit: "Durable, salon-length elegance tailored to your hands.",
            badge: "Most Popular",
          },
          {
            name: "Nexa Luxe Gel Manicure",
            duration: "50 min",
            price: "₹899",
            description: "High-gloss LED-cured gel polish with cuticle care.",
            benefit: "Weeks of chip-free shine.",
          },
          {
            name: "Signature Pedicure",
            duration: "45 min",
            price: "₹799",
            description: "Soothing soak, exfoliation, callus care, and polish.",
            benefit: "Soft, refreshed, neatly groomed feet.",
          },
          {
            name: "Express Manicure",
            duration: "30 min",
            price: "₹499",
            description: "Quick shaping, cuticle tidy, and polish.",
            benefit: "Fast, clean polish for busy schedules.",
          },
        ],
      },
    ],
  },
  {
    id: "cut-styling-makeup",
    title: "Cut, Styling & Makeup",
    description:
      "From precision haircuts and bouncy red-carpet blowouts to sweat-proof HD bridal makeup using MAC, Huda Beauty, and Charlotte Tilbury.",
    priceRange: "₹399 – ₹6,999",
    iconKey: "flower",
    tag: "Bridal & Events",
    gridSpan: 6,
    fullDetails: {
      duration: "25 – 180 Minutes",
      process:
        "Starts with a face-shape or skin-prep consultation, followed by bespoke cutting, heat-protected styling, or long-wear HD artistry.",
      benefits: [
        "Precision cuts tailored to your face geometry and daily routine",
        "Flash-photography ready, high-definition bridal & party makeup",
        "Humidity-resistant, long-wear setting techniques",
        "Complete hair, drape, and look coordination for events",
      ],
    },
    menuSections: [
      {
        heading: "Cut & Styling",
        items: [
          {
            name: "Nexa Signature Precision Cut",
            duration: "75 min",
            price: "₹499",
            description: "Includes Hair Wash, Blow Dry & Styling.",
            benefit: "Flattering silhouette matched to your face shape.",
            badge: "Most Recommended",
          },
          {
            name: "Nexa Custom Restyle Session",
            duration: "90 min",
            price: "₹2,299",
            description: "Full restyle transformation with consultation and finish.",
            benefit: "Ideal when you're ready for a bold new look.",
          },
          {
            name: "Nexa Event Styling",
            duration: "60–90 min",
            price: "₹1,799",
            description: "Buns, waves, and party-ready styling for celebrations.",
            benefit: "Holds cleanly throughout long events.",
          },
          {
            name: "Nexa Red Carpet Blowout",
            duration: "60 min",
            price: "₹999",
            description: "Bouncy, glossy salon blow-dry styling.",
            benefit: "Sleek movement and effortless volume.",
          },
          {
            name: "Nexa Express Trim & Polish",
            duration: "25 min",
            price: "₹399",
            description: "Quick shape tidy-up between haircuts.",
            benefit: "Removes split ends while keeping length.",
          },
        ],
      },
      {
        heading: "Makeup & Bridal",
        items: [
          {
            name: "Bridal Makeup Package",
            duration: "120–180 min",
            price: "From ₹6,999",
            description: "HD / Airbrush bridal makeup with hair & draping coordination.",
            benefit: "Photo-ready longevity across full wedding ceremonies.",
            badge: "Signature",
          },
          {
            name: "Bridal Styling Package (Trial + Event)",
            duration: "Trial + Day of Event",
            price: "From ₹5,999",
            description: "Complete trial session plus wedding-day hair & makeup finish.",
            benefit: "Zero wedding-morning guesswork.",
          },
          {
            name: "Bridal Styling Trial",
            duration: "120 min",
            price: "₹2,499",
            description: "Dedicated look preview before your wedding.",
            benefit: "Test shades, hairstyles, and finish in advance.",
          },
          {
            name: "Day Glam Makeup",
            duration: "60 min",
            price: "₹2,499",
            description: "Soft-glam makeup for parties, sangeet, and receptions.",
            benefit: "Luminous, camera-friendly finish.",
          },
        ],
      },
    ],
  },
];

export const BOOKABLE_SERVICES: BookableServiceOption[] = SERVICES.flatMap((category) =>
  category.menuSections
    .filter((section) => section.heading !== "Facial Boosters")
    .flatMap((section) =>
      section.items.map((item) => ({
        value: item.name,
        category: category.title,
        price: item.price,
        duration: item.duration || category.fullDetails.duration,
      }))
    )
);
