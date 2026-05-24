"use client";

import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  height?: number | string;
  width?: number | string;
  lightMode?: boolean;
}

export default function Logo({
  className = "",
  height = "42px",
  width = "auto",
  lightMode = false,
}: LogoProps) {
  // If lightMode is true, we use the logo with dark text (for white/light backgrounds).
  // If lightMode is false, we use the logo with white/yellow text (for dark backgrounds).
  const logoSrc = lightMode
    ? "/images/logo_transparent_light.png"
    : "/images/logo_transparent_dark.png";

  return (
    <div
      className={`relative shrink-0 flex items-center ${className}`}
      style={{
        height: height,
        width: width === "auto" ? "168px" : width, // 4:1 aspect ratio matching the logo dimensions
        aspectRatio: "140/35",
      }}
    >
      <Image
        src={logoSrc}
        alt="Nexa Professional Beauty Salon"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
