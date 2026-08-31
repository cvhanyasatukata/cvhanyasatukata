"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";

interface HeroProps {
  onOpenRegister: () => void;
}

export const HarumJayaHero: React.FC<HeroProps> = ({ onOpenRegister }) => {
  const handleRegisterClick = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onOpenRegister();
  };

  return (
    <section className="relative min-h-[480px] sm:min-h-[540px] md:min-h-[580px] flex items-center justify-center bg-neutral-900 overflow-hidden">
      
      {/* Background Image: Construction cranes & modern building */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=80')`,
        }}
      >
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Hero Yellow Banner Content (Matches reference) */}
      <div className="relative z-10 container mx-auto px-4 max-w-4xl py-12">
        <div className="bg-[#fcd34d]/85 backdrop-blur-[2px] border border-amber-300/80 rounded-md shadow-2xl p-6 sm:p-10 md:p-14 text-center mx-auto max-w-2xl transform transition-all hover:scale-[1.01]">
          
          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-wide text-neutral-950 uppercase leading-tight">
            DAFTAR SERTIFIKAT KOMPETENSI KERJA
          </h2>

          {/* Highlight Yellow Box: Lisensi oleh BNSP */}
          <div className="my-5 sm:my-6 py-2.5 px-4 bg-[#f59e0b]/80 border-y-2 border-neutral-900/90 inline-block w-full max-w-lg shadow-sm">
            <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-neutral-950 tracking-normal">
              Lisensi oleh BNSP
            </p>
          </div>

          {/* Action Button: KLIK UNTUK DAFTAR */}
          <div className="pt-2">
            <button
              onClick={handleRegisterClick}
              className="inline-flex items-center justify-center gap-2 bg-[#232428] hover:bg-neutral-900 text-white font-serif font-bold italic text-sm sm:text-base px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-neutral-700"
            >
              <span>KLIK UNTUK DAFTAR</span>
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>

        </div>
      </div>

    </section>
  );
};