"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Filter } from "lucide-react";

const Proyek: React.FC = () => {
  const projects = [
    { title: "Revitasi SD Negeri 1 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1580587771525-71b0e5ad3f1d?auto=format&fit=crop&w=700&q=80" },
    { title: "Revitasi SD Negeri 2 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1580587771525-71b0e5ad3f1d?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Gedung Rektorat (ISBI)", category: "Kontraktor", location: "Banda Aceh", year: "2023", status: "Selesai", image: "https://images.unsplash.com/photo-1565791444011-69c2505d5477?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Prasarana Pertanian", category: "Kontraktor", location: "Aceh", year: "2023", status: "Selesai", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Gedung Balai Nikah dan Manasik Haji KUA Kec.Tadu Raya Kabupaten Nagan Raya Tahun Anggaran 2020", category: "Kontraktor", location: "Tadu Raya, Nagan Raya", year: "2020", status: "Selesai", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Rumah Susun Ponpes Mu'jizatul Qur'an Al - Hasanie Asy - Syafi'ie", category: "Kontraktor", location: "Banda Aceh", year: "2022", status: "Selesai", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80" },
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Portofolio Proyek" 
        subtitle="Galeri lengkap proyek konstruksi, leveransier, dan aktivitas sertifikasi yang telah kami selesaikan dengan hasil terbaik."
        breadcrumb="PROYEK"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => (
              <div key={idx} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                    <span className="bg-slate-900/90 text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">{p.category}</span>
                    <span className={`${p.status === "Selesai" ? "bg-emerald-600/95" : "bg-amber-500/95"} text-white text-[11px] font-bold px-2.5 py-1 rounded-md`}>{p.status}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-sky-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">{p.year}</div>
                </div>
                <div className="p-5">
                  <h4 className="font-sans font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                    {p.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-sky-600" />
                    <span>{p.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {projects.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm">
              <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Proyek tidak ditemukan dengan kriteria tersebut.</p>
            </div>
          )}

        </div>
      </section>
    </PageLayout>
  );
};

export default Proyek;