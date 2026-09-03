"use client";

import React from "react";
import { Building2, Award, HardHat, Truck, Wrench, ShieldCheck, Layers, PackageCheck } from "lucide-react";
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
      badge: "Lisensi BNSP",
      action: "Daftar Sertifikasi",
    },
    {
      icon: Truck,
      title: "Jasa Leveransier & Pengadaan",
      desc: "Suplai material konstruksi berkualitas tinggi, agregat pasir/batu, besi beton, semen, dan logistik proyek tepat waktu.",
      badge: "Leveransier",
      action: "Pesan Material",
    },
    {
      icon: Building2,
      title: "General Contractor Gedung",
      desc: "Pembangunan fisik gedung perkantoran, fasilitas komersial, perumahan, dan infrastruktur berskala nasional.",
      badge: "Kontraktor",
      action: "Konsultasi Proyek",
    },
    {
      icon: HardHat,
      title: "Arsitektur & Desain Struktur",
      desc: "Perencanaan gambar teknik 3D modern, analisis kelayakan struktur tahan gempa, dan manajemen biaya RAB.",
      badge: "Arsitektur",
      action: "Lihat Desain",
    },
    {
      icon: PackageCheck,
      title: "Sewa & Pengadaan Alat Berat",
      desc: "Penyediaan armada excavator, crane, dump truck, dan perlengkapan konstruksi modern dengan operator bersertifikat.",
      badge: "Alat Berat",
      action: "Sewa Alat",
    },
    {
      icon: ShieldCheck,
      title: "Pelatihan K3 Konstruksi",
      desc: "Bimbingan teknis K3 (Kesehatan dan Keselamatan Kerja) sesuai standar ketat Kementerian Ketenagakerjaan.",
      badge: "K3 Standar",
      action: "Ikuti Bimtek",
    },
  ];

  return (
    <section id="layanan" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
            BIDANG USAHA &amp; LAYANAN UTAMA
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">
            Solusi Terpadu Contractor, Leveransier &amp; Sertifikasi
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-500 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center shadow-inner group-hover:bg-sky-500 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase bg-sky-50 text-sky-700 border border-sky-200 px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-lg text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onOpenRegister}
                    className="w-full text-xs font-bold border-slate-300 group-hover:bg-slate-900 group-hover:text-sky-400 group-hover:border-slate-900 transition-colors"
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