"use client";

import React from "react";
import { CheckCircle, Award, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Image & Experience Badge */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
                alt="Proyek PT Hanya Satu Kata"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-slate-900 text-white p-5 rounded-xl shadow-2xl border-2 border-sky-400 max-w-[230px]">
              <p className="text-3xl font-black font-sans text-sky-400">Terpercaya</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Komitmen Kualitas Konstruksi &amp; Pasokan Leveransier</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              PROFIL PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug">
              PT HANYA SATU KATA: Solusi Terintegrasi Contractor &amp; Leveransier
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              <strong>PT HANYA SATU KATA</strong> beroperasi sebagai kontraktor umum (*general contractor*) dan leveransier terkemuka yang menyediakan jasa konstruksi terpadu dan penyediaan pasokan material proyek secara tepat waktu.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Penyedia Jasa Konstruksi & Leveransier",
                "Suplai Material & Alat Berat Terlengkap",
                "Standar Mutu & Keselamatan K3 Ketat",
                "Tim Ahli & Tenaga Kerja Terlatih",
                "Jaminan Ketepatan Waktu & Anggaran",
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
                          <a href="#layanan">
                            <Button
                              className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-10 shadow-md shadow-sky-600/20"
                            >
                              Lihat Layanan
                            </Button>
                          </a>
                          <a href="#proyek">
                            <Button
                              variant="outline"
                              className="border-slate-300 text-slate-800 hover:bg-slate-100 font-bold text-xs uppercase px-6 h-10"
                            >
                              Lihat Proyek
                            </Button>
                          </a>
                        </div>

          </div>

        </div>

      </div>
    </section>
  );
};