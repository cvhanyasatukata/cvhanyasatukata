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
  const heightMap = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12 sm:h-14",
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Logo Gambar */}
      <img
        src="/images/logo-hsk.png"
        alt="Logo HSK - CV Hanya Satu Kata"
        className={`${heightMap[size]} w-auto flex-shrink-0 transition-transform duration-300 hover:scale-105`}
      />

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
                CV HANYA SATU KATA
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
              {/* Domain */}
              <span
                className={`font-mono font-medium tracking-wider mt-0.5 ${
                  size === "sm"
                    ? "text-[8px]"
                    : size === "lg"
                    ? "text-[10px] sm:text-xs"
                    : "text-[9px] sm:text-[10px]"
                } ${lightMode ? "text-slate-400" : "text-slate-400"}`}
              >
                cv-hanyasatukata
              </span>
            </div>
    </div>
  );
};
