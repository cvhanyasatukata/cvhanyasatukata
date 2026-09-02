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
    <section className="relative min-h-[520px] sm:min-h-[580px] md:min-h-[620px] flex items-center justify-center overflow-hidden">
      
      {/* Background Image: Full cover, no overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-background.png')`,
        }}
      />

      {/* Hero Image Only - No content box */}

    </section>
  );
};