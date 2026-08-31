"use client";

import React, { useState } from "react";
import { Briefcase, Newspaper, Calendar, MapPin, ArrowRight, UserCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { showSuccess } from "@/utils/toast";

interface CareerNewsProps {
  onOpenRegister: () => void;
}

export const HarumJayaCareerNews: React.FC<CareerNewsProps> = ({ onOpenRegister }) => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const jobs = [
    {
      title: "Site Engineer / Pelaksana Lapangan",
      type: "Full Time",
      location: "Banda Aceh & Proyek Lapangan",
      qualification: "S1 Teknik Sipil / Arsitektur, memiliki SKK BNSP menjadi nilai tambah.",
    },
    {
      title: "Quantity Surveyor & Estimator Biaya",
      type: "Full Time",
      location: "Kantor Pusat Banda Aceh",
      qualification: "D3/S1 Teknik Sipil, menguasai perhitungan RAB & Microsoft Project/Excel.",
    },
    {
      title: "Staff Logistik & Leveransier Lapangan",
      type: "Full Time",
      location: "Wilayah Banda Aceh & Aceh Besar",
      qualification: "Minimal SMA/SMK/D3, berpengalaman dalam koordinasi armada & suplai material.",
    },
  ];

  const newsItems = [
    {
      title: "Pemberian Pembekalan dan Uji Kompetensi Tenaga Kerja Konstruksi Resmi BNSP",
      date: "28 Agustus 2024",
      category: "Sertifikasi",
      snippet: "PT Hanya Satu Kata kembali memfasilitasi uji kompetensi puluhan tenaga pelaksana konstruksi guna standarisasi mutu pembangunan daerah.",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Kesiapan Suplai Material & Agregat untuk Percepatan Proyek Infrastruktur",
      date: "15 Agustus 2024",
      category: "Leveransier",
      snippet: "Memastikan ketersediaan armada alat berat dan pasokan bahan bangunan berkualitas terbaik demi ketepatan jadwal pembangunan mitra kerja.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Penerapan Standar Keselamatan dan Kesehatan Kerja (K3) di Seluruh Titik Proyek",
      date: "02 Agustus 2024",
      category: "Manajemen K3",
      snippet: "Komitmen tanpa henti dalam menjaga standar keselamatan kerja bagi seluruh teknisi, operator, dan pengawas konstruksi.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const handleApply = (jobTitle: string) => {
    showSuccess(`Terima kasih! Silakan kirimkan CV Anda ke hanyasatukata@gmail.com dengan subjek "${jobTitle}".`);
  };

  return (
    <>
      {/* KARIR SECTION */}
      <section id="karir" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              PELUANG BERGABUNG
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">
              Karir &amp; Rekrutmen PT Hanya Satu Kata
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Bergabunglah bersama tim profesional kami dalam mewujudkan pembangunan infrastruktur berkualitas dan pengadaan terpercaya.
            </p>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-500 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase bg-sky-100 text-sky-800 px-2.5 py-0.5 rounded">
                      {job.type}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-sky-600" />
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <h3 className="font-sans font-bold text-base text-slate-900 mb-2">
                    {job.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {job.qualification}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Button 
                    onClick={() => handleApply(job.title)}
                    className="w-full bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white font-bold text-xs uppercase h-9 transition-colors"
                  >
                    Lamar Posisi Ini &rarr;
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      <section id="berita" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              KABAR &amp; AKTIVITAS
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">
              Berita &amp; Update Terkini Perusahaan
            </h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item, idx) => (
              <div 
                key={idx}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-slate-100 relative">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute top-3 right-3 bg-slate-900/90 text-sky-400 text-[10px] font-bold px-2.5 py-1 rounded border border-slate-700">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px] mb-2 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-sans font-bold text-base text-slate-900 mb-2 group-hover:text-sky-600 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                      {item.snippet}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a 
                    href="#berita"
                    className="text-sky-600 hover:text-sky-700 font-bold text-xs flex items-center gap-1 pt-3 border-t border-slate-100"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};