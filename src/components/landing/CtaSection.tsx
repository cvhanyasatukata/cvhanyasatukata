"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

interface CtaSectionProps {
  onOpenDemo: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenDemo }) => {
  const handleClick = () => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 }
    });
    onOpenDemo();
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-indigo-700 via-indigo-600 to-violet-600 text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
          
          {/* Subtle decoration circles */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Mulai Transformasi Digital Sekarang</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Siap Membawa Bisnis Anda ke Tingkat Selanjutnya?
            </h2>

            <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Gabung bersama ribuan pelaku usaha yang telah meningkatkan omzet dan produktivitas mereka hingga 3x lipat dengan CV Hanya Satu Kata.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={handleClick}
                className="w-full sm:w-auto h-12 px-8 bg-white text-indigo-700 hover:bg-neutral-100 font-bold shadow-lg hover:scale-105 transition-all text-base gap-2"
              >
                Coba Gratis Sekarang
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={onOpenDemo}
                className="w-full sm:w-auto h-12 px-7 bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white font-semibold text-base"
              >
                Jadwalkan Konsultasi
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 text-xs text-indigo-200">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Garansi kepuasan 30 hari
              </span>
              <span>•</span>
              <span>Tanpa kontrak mengikat</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};