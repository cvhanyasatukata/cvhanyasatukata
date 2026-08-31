"use client";

import React from "react";
import { CheckCircle, Award, Shield, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 bg-white border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Image & Experience Badge */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden shadow-xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
                alt="Proyek PT Harum Jaya"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-[#243342] text-white p-5 rounded-lg shadow-xl border-2 border-amber-400 max-w-[220px]">
              <p className="text-3xl font-black font-serif text-amber-400">15+ Tahun</p>
              <p className="text-xs text-gray-200 font-medium mt-0.5">Pengalaman Dedikasi Konstruksi & Sertifikasi Terpercaya</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[#c8232c] font-bold text-xs uppercase tracking-widest">
              TENTANG PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 leading-snug">
              PT Harum Jaya: Mewujudkan Rencana Menjadi Kenyataan Nyata
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Sebagai salah satu perusahaan konstruksi dan arsitektur terkemuka, <strong>PT HARUM JAYA</strong> berkomitmen memberikan standar kualitas tertinggi dalam setiap pengerjaan infrastruktur, gedung, serta pengembangan SDM konstruksi nasional melalui uji kompetensi resmi berlisensi BNSP.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Terlisensi Resmi BNSP & LPJK",
                "Standar Mutu & Keselamatan K3",
                "Didukung Tenaga Ahli Bersertifikat",
                "Portofolio Proyek Swasta & Pemerintah",
                "Peralatan & Teknologi Terkini",
                "Komitmen Tepat Waktu & Anggaran",
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-800">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Button 
                onClick={onOpenRegister}
                className="bg-[#c8232c] hover:bg-red-800 text-white font-bold text-xs uppercase px-6"
              >
                Daftar Sertifikasi BNSP
              </Button>
              <a href="#proyek">
                <Button 
                  variant="outline"
                  className="border-gray-400 text-gray-800 hover:bg-gray-100 font-bold text-xs uppercase px-6"
                >
                  Lihat Portofolio Proyek
                </Button>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};