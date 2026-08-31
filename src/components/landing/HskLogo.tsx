"use client";

import React from "react";

interface HskLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  lightMode?: boolean;
}

export const HskLogo: React.FC<HskLogoProps> = ({
  className = "",
  size = "md",
  lightMode = false,
}) => {
  const iconSize = size === "sm" ? 36 : size === "lg" ? 56 : 46;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Hexagon Geometric HK/HSK Icon matching the logo */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 hover:scale-105"
      >
        {/* Outer Hexagon Border */}
        <path
          d="M50 4L90 26.5V73.5L50 96L10 73.5V26.5L50 4Z"
          stroke={lightMode ? "#ffffff" : "#1e293b"}
          strokeWidth="7"
          strokeLinejoin="round"
        />

        {/* Cyan/Blue Left 'H' Structure */}
        <path
          d="M26 31V69M26 50H46M46 31V69"
          stroke="#0088ff"
          strokeWidth="8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Charcoal Right 'K' Structure */}
        <path
          d="M54 31V69M74 34L54 50L75 66"
          stroke={lightMode ? "#94a3b8" : "#475569"}
          strokeWidth="8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span
          className={`font-sans font-black tracking-tight leading-none ${
            size === "sm"
              ? "text-base"
              : size === "lg"
              ? "text-2xl sm:text-3xl"
              : "text-xl sm:text-2xl"
          } ${lightMode ? "text-white" : "text-[#111827]"}`}
        >
          HANYA SATU KATA
        </span>
        <span
          className={`font-serif font-bold tracking-[0.18em] uppercase mt-0.5 ${
            size === "sm"
              ? "text-[9px]"
              : size === "lg"
              ? "text-xs sm:text-sm"
              : "text-[10px] sm:text-xs"
          } ${lightMode ? "text-sky-400" : "text-[#0284c7]"}`}
        >
          CONTRACTOR &amp; LEVERANSIER
        </span>
      </div>
    </div>
  );
};