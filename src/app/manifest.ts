import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nexa Beauty Salon | Silvassa",
    short_name: "Nexa Salon",
    description:
      "Silvassa's luxury beauty destination for hair transformations, bridal makeup, facials, and nail artistry.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#B76E79",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
