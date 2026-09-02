"use client";

import React from "react";
import { ChevronRight, ShieldCheck, Award, Truck } from "lucide-react";
import confetti from "canvas-confetti";

interface HeroProps {
  onOpenRegister: () => void;
}

export const HarumJayaHero: React.FC<HeroProps> = ({ onOpenRegister }) => {
  const handleRegisterClick = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });
    onOpenRegister();
  };

  return (
    <section className="relative min-h-[520px] sm:min-h-[580px] md:min-h-[620px] flex items-center justify-center bg-slate-950 overflow-hidden">
      
      {/* Background Image: Construction & industrial project */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('/images/hero-background.png')`,
        }}
      >
        {/* Modern dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-900/80" />
      </div>

      {/* Hero Content - Just background image, no overlay box */}

    </section>
  );
};