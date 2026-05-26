import type { Metadata } from "next";
import "./globals.css";

/**
 * SEO Metadata — Targeting "Best Salon in Silvassa"
 * Structured for maximum local search visibility in Silvassa, Dadra & Nagar Haveli
 */
export const metadata: Metadata = {
  title: "Nexa Beauty Salon | Best Premium Salon in Silvassa | Hair, Skin & Bridal",
  description:
    "Nexa Beauty Salon, Silvassa — The most trusted luxury salon for hair rebonding, keratin treatments, bridal makeup, facials, hair colour & nail art. Trained by L'Oréal, Wella & Schwarzkopf Professional. 4.9★ Google rated | 1000+ happy clients. Book your appointment today!",
  keywords: [
    "best salon in Silvassa",
    "luxury salon Silvassa",
    "hair rebonding Silvassa",
    "bridal makeup Silvassa",
    "keratin treatment Silvassa",
    "hair colour Silvassa",
    "beauty salon Silvassa",
    "facial Silvassa",
    "nail art Silvassa",
    "Nexa Beauty Salon",
    "salon near Kilvani Naka",
    "hair spa Silvassa",
    "best hair salon Dadra Nagar Haveli",
    "premium salon near me",
    "hair smoothening Silvassa",
    "balayage highlights Silvassa",
  ],
  authors: [{ name: "Nexa Beauty Salon" }],
  openGraph: {
    title: "Nexa Beauty Salon | Best Premium Salon in Silvassa",
    description:
      "Silvassa's most trusted salon for hair, skin & bridal services. Expert stylists trained by L'Oréal, Wella & Schwarzkopf. 4.9★ rated by 1000+ clients. Visit us at Premaldeep Square, Kilvani Naka.",
    url: "https://nexabeautysalon.com",
    siteName: "Nexa Beauty Salon",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexa Beauty Salon | Best Premium Salon in Silvassa",
    description:
      "Transform your look at Silvassa's top-rated luxury salon. Hair, skin, bridal & nail services. Book now!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://nexabeautysalon.com",
  },
};

/**
 * Schema.org Structured Data — LocalBusiness + BeautySalon
 * Targeting Google Knowledge Panel and rich results for "salon in Silvassa"
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Nexa Beauty Salon",
  image: "https://nexabeautysalon.com/og-image.jpg",
  "@id": "https://nexabeautysalon.com",
  url: "https://nexabeautysalon.com",
  telephone: "+91-8980985506",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 112, Premaldeep Square, Opp. Avanti Store, Sonar Gully, Kilvani Naka",
    addressLocality: "Silvassa",
    addressRegion: "Dadra and Nagar Haveli and Daman and Diu",
    postalCode: "396230",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 20.2666,
    longitude: 73.0166,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "523",
    bestRating: "5",
  },
  priceRange: "₹₹₹",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Nexa Beauty Services",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Hair Treatments",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hair Rebonding & Smoothening",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Keratin Treatment",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Nanoplastia Silk Treatment",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hair Botox Renewal",
            },
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Hair Colour",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Balayage Colour Art",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Global Hair Colour",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ombre Transformation",
            },
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Skin & Facial Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Whitening Glow Facial",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Gold Radiance Facial",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hydra Boost Facial",
            },
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Bridal & Makeup",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bridal Makeup Package",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Day Glam Makeup",
            },
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Nail Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Luxe Gel Manicure",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Signature Pedicure",
            },
          },
        ],
      },
    ],
  },
};

import LenisProvider from "@/components/LenisProvider";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Preconnect for Google Fonts performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <LenisProvider>{children}</LenisProvider>

        {/* Google Analytics 4 Integration */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
        />
        <Script
          id="ga4-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        
        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}
