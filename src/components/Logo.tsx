"use client";

interface LogoProps {
  className?: string;
  height?: number | string;
  lightMode?: boolean;
}

/**
 * Logo — Crisp inline SVG brand mark & wordmark for Nexa Beauty Salon.
 *
 * Uses `lightMode={true}` on light surfaces (pearl/cream hero, white glass navbar)
 * and `lightMode={false}` on dark onyx surfaces (footer, dark banners, mobile drawer).
 */
export default function Logo({
  className = "",
  height = 42,
  lightMode = false,
}: LogoProps) {
  const numericHeight = typeof height === "number" ? height : parseInt(height, 10) || 42;
  const primaryText = lightMode ? "var(--color-deep-slate)" : "#FAFAFA";
  const accentColor = lightMode ? "var(--color-rose-gold)" : "var(--color-rose-gold-light)";
  const subText = lightMode ? "var(--color-deep-slate-light)" : "rgba(250, 250, 250, 0.72)";
  const badgeBg = lightMode ? "var(--color-rose-gold)" : "rgba(183, 110, 121, 0.22)";
  const badgeBorder = lightMode ? "var(--color-rose-gold-dark)" : "rgba(212, 160, 167, 0.45)";

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}
      style={{ height: `${numericHeight}px` }}
    >
      {/* Luxury Monogram Badge */}
      <svg
        width={numericHeight}
        height={numericHeight}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="12"
          fill={badgeBg}
          stroke={badgeBorder}
          strokeWidth="1.2"
        />
        {/* Stylised N + sparkle motif */}
        <path
          d="M14 30V14L27.5 29V14"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 10.5L32.4 12.8L34.7 13.7L32.4 14.6L31.5 16.9L30.6 14.6L28.3 13.7L30.6 12.8L31.5 10.5Z"
          fill={lightMode ? "#FDF8F5" : "#E0BFB8"}
        />
      </svg>

      {/* Brand Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className="text-xl sm:text-[22px] font-bold tracking-tight"
          style={{
            fontFamily: "var(--font-display)",
            color: primaryText,
          }}
        >
          Nexa
          <span style={{ color: accentColor }}>.</span>
        </span>
        <span
          className="text-[9px] font-semibold uppercase tracking-[0.24em] mt-0.5"
          style={{
            fontFamily: "var(--font-body)",
            color: subText,
          }}
        >
          Beauty Salon
        </span>
      </span>
    </span>
  );
}
