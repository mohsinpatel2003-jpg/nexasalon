import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import LenisProvider from "@/components/LenisProvider";
import { SERVICES } from "@/data/services";
import "./globals.css";

const playfair = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "./fonts/playfair-display-italic-latin.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
const hasValidGaId =
  Boolean(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

export const metadata: Metadata = {
  metadataBase: new URL("https://nexabeautysalon.com"),
  title: {
    default: "Nexa Beauty Salon | Best Premium Salon in Silvassa | Hair, Skin & Bridal",
    template: "%s | Nexa Beauty Salon Silvassa",
  },
  description:
    "Nexa Beauty Salon, Silvassa — Silvassa's luxury salon for 0% bleach, 100% pure natural & vegan hair colour, hair rebonding, keratin treatments, bridal makeup, facials & nail art. 4.9★ Google rated | 1,000+ happy clients.",
  keywords: [
    "best salon in Silvassa",
    "bleach free hair colour Silvassa",
    "vegan hair colour Silvassa",
    "natural hair colour Silvassa",
    "no bleach balayage Silvassa",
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
    "hair smoothening Silvassa",
    "balayage highlights Silvassa",
  ],
  authors: [{ name: "Nexa Beauty Salon" }],
  openGraph: {
    title: "Nexa Beauty Salon | Zero-Bleach Vegan Hair Colour & Luxury Salon in Silvassa",
    description:
      "Silvassa's trusted luxury salon featuring 0% bleach, 100% pure natural & vegan hair colour alongside hair, skin, nails & bridal artistry. 4.9★ rated at Premaldeep Square, Kilvani Naka.",
    url: "https://nexabeautysalon.com",
    siteName: "Nexa Beauty Salon",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexa Beauty Salon | Zero-Bleach Vegan Hair Colour & Luxury Salon in Silvassa",
    description:
      "100% pure natural & vegan hair colour with 0% bleach, plus bridal, skin & nail artistry at Silvassa's top-rated salon.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Nexa Beauty Salon",
  image: "https://nexabeautysalon.com/opengraph-image",
  "@id": "https://nexabeautysalon.com",
  url: "https://nexabeautysalon.com",
  telephone: "+91-8980985506",
  sameAs: ["https://www.instagram.com/nexa.salon/"],
  hasMap: "https://maps.google.com/?q=Nexa+Beauty+Salon+Premaldeep+Square+Silvassa",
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
    itemListElement: SERVICES.map((category) => ({
      "@type": "OfferCatalog",
      name: category.title,
      itemListElement: category.menuSections.flatMap((section) =>
        section.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
            description: item.description,
          },
        }))
      ),
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <LenisProvider>{children}</LenisProvider>

        {hasValidGaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="ga4-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}
