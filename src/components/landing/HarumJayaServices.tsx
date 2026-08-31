"use client";

import React from "react";
import { Building2, Award, HardHat, Home, Wrench, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  onOpenRegister: () => void;
}

export const HarumJayaServices: React.FC<ServicesProps> = ({ onOpenRegister }) => {
  const services = [
    {
      icon: Award,
      title: "Sertifikasi Kompetensi Kerja (SKK)",
      desc: "Uji kompetensi terlisensi BNSP & LPJK untuk Tenaga Ahli & Terampil bidang Konstruksi, Arsitektur, dan Sipil.",
      badge: "Terlisensi BNSP",
      action: "Daftar SKK",
    },
    {
      icon: Building2,
      title: "Konstruksi & Kontraktor Gedung",
      desc: "Pelaksanaan pembangunan gedung komersial, fasilitas publik, perumahan, serta infrastruktur berskala nasional.",
      badge: "Konstruksi",
      action: "Konsultasi",
    },
    {
      icon: HardHat,
      title: "Arsitektur & Desain Struktur",
      desc: "Perencanaan gambar kerja arsitektur 3D modern, perhitungan struktur tahan gempa, dan manajemen konstruksi.",
      badge: "Desain 3D",
      action: "Lihat Desain",
    },
    {
      icon: ShieldCheck,
      title: "Pelatihan K3 Konstruksi",
      desc: "Bimbingan teknis Kesehatan dan Keselamatan Kerja (K3) standar Kementerian Ketenagakerjaan.",
      badge: "Diklat K3",
      action: "Ikuti Diklat",
    },
    {
      icon: Home,
      title: "Harum Jaya Guest House",
      desc: "Fasilitas akomodasi dan penginapan representatif yang nyaman bagi para mitra, peserta pelatihan, dan tamu.",
      badge: "Akomodasi",
      action: "Reservasi",
    },
    {
      icon: Wrench,
      title: "Konsultasi & Pengawasan Proyek",
      desc: "Layanan supervisi profesional untuk menjamin mutu, ketepatan waktu, dan efisiensi anggaran pembangunan.",
      badge: "Supervisi",
      action: "Hubungi Kami",
    },
  ];

  return (
    <section id="layanan" className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#c8232c] font-bold text-xs uppercase tracking-widest">
            BIDANG USAHA & LAYANAN UNGGULAN
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-1">
            Solusi Terpadu Konstruksi, Arsitektur & Sertifikasi Kerja
          </h2>
          <div className="w-20 h-1 bg-[#c8232c] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md hover:border-amber-500 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#243342] text-amber-400 flex items-center justify-center shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onOpenRegister}
                    className="w-full text-xs font-bold border-gray-300 hover:bg-[#243342] hover:text-amber-400 hover:border-[#243342] transition-colors"
                  >
                    {item.action} &rarr;
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};