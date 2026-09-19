"use client";

import React from "react";
import { useHeroContent } from "@/hooks/useHomeContent";

interface HarumJayaHeroProps {
  onOpenRegister?: () => void;
}

export const HarumJayaHero: React.FC<HarumJayaHeroProps> = () => {
  const hero = useHeroContent();

  return (
    <section className="relative min-h-[480px] sm:min-h-[540px] md:min-h-[600px] lg:min-h-[640px] flex items-center overflow-hidden bg-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${hero.bgImage}')`,
          backgroundPosition: "right center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="w-8 sm:w-10 h-0.5 bg-sky-600" />
            <span className="text-sky-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest">
              {hero.badge}
            </span>
          </div>

          <h1 className="font-sans font-black text-slate-900 leading-[0.95] tracking-tight">
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{hero.title1}</span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-sky-600">{hero.title2}</span>
            <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{hero.title3}</span>
          </h1>

          <div className="w-12 sm:w-16 h-1 bg-slate-900 mt-4 sm:mt-5 mb-4 sm:mb-5" />

          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-md mb-6 sm:mb-8">
            {hero.desc}
          </p>
        </div>
      </div>
    </section>
  );
};
