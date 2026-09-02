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
          backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=80')`,
        }}
      >
        {/* Modern dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-900/80" />
      </div>

      {/* Hero Badge Box */}
      <div className="relative z-10 container mx-auto px-4 max-w-4xl py-12">
        <div className="bg-slate-900/90 backdrop-blur-md border-2 border-sky-500/40 rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12 text-center mx-auto max-w-2xl transform transition-all">
          
          {/* Badge Top */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-semibold uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5 text-sky-400" />
            General Contractor &amp; Leveransier Resmi
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-black tracking-tight text-white uppercase leading-tight">
            DAFTAR SERTIFIKAT KOMPETENSI KERJA
          </h2>

          {/* Highlight Cyan Box */}
          <div className="my-5 sm:my-6 py-3 px-5 bg-gradient-to-r from-sky-600 to-blue-700 border border-sky-400/50 rounded-xl inline-block w-full max-w-lg shadow-lg shadow-sky-600/20">
            <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white tracking-normal drop-shadow">
              Lisensi oleh BNSP
            </p>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
            Mitra terpercaya untuk pengadaan material konstruksi, pengerjaan proyek sipil gedung, dan sertifikasi keahlian tenaga kerja resmi.
          </p>

          {/* Action Button: KLIK UNTUK DAFTAR */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRegisterClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold uppercase text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-lg shadow-sky-500/30 hover:scale-105 transition-all duration-300"
            >
              <span>KLIK UNTUK DAFTAR SKK</span>
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>

            <a
              href="#layanan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full border border-slate-700 transition-colors"
            >
              <Truck className="w-4 h-4 text-sky-400" />
              <span>Layanan Leveransier</span>
            </a>
          </div>

        </div>
      </div>

    </section>
  );
};