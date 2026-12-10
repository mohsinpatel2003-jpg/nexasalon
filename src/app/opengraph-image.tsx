import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #1A1A1A 0%, #2C1E22 65%, #1A1A1A 100%)",
          color: "#FAFAFA",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "24px",
              letterSpacing: "0.24em",
              color: "#E0BFB8",
              fontFamily: "sans-serif",
            }}
          >
            NEXA BEAUTY SALON · SILVASSA
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(212, 160, 167, 0.5)",
              background: "rgba(183, 110, 121, 0.2)",
              color: "#FAFAFA",
              fontSize: "20px",
              fontFamily: "sans-serif",
            }}
          >
            4.9 / 5 Google Rated
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.08 }}>
            Where Beauty Becomes an Experience
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "rgba(250, 250, 250, 0.8)",
              fontFamily: "sans-serif",
            }}
          >
            0% Bleach Pure Vegan Hair Colour · Rebonding · Keratin · Bridal &amp; Nails
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 160, 167, 0.25)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#D4A0A7",
            fontFamily: "sans-serif",
          }}
        >
          <span>Shop 112, Premaldeep Square, Kilvani Naka, Silvassa</span>
          <span>Open Daily · 10 AM – 8 PM</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
