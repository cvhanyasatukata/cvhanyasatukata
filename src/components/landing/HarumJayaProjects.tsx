"use client";

import React, { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";

export const HarumJayaProjects: React.FC = () => {
  const [filter, setFilter] = useState("Semua");

  const projects = [
    {
      title: "Pembangunan Gedung Kantor & Komersial",
      category: "Kontraktor",
      location: "Jakarta & Sekitarnya",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Suplai Material Agregat & Besi Baja Proyek Tol",
      category: "Leveransier",
      location: "Jawa Barat",
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pusat Uji Kompetensi & Sertifikasi BNSP",
      category: "Sertifikasi",
      location: "Pusat Pelatihan HSK",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pengadaan & Logistik Alat Berat Tambang/Sipil",
      category: "Leveransier",
      location: "Sumatera",
      image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pembangunan Fasilitas Medis & Rumah Sakit",
      category: "Kontraktor",
      location: "Jawa Tengah",
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Renovasi Kawasan Industri Modern",
      category: "Arsitektur",
      location: "Banten",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const categories = ["Semua", "Kontraktor", "Leveransier", "Sertifikasi", "Arsitektur"];

  const filteredProjects = filter === "Semua" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="proyek" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
            PORTOFOLIO TERBARU
          </span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">
            Galeri Proyek Kontraktor &amp; Pengadaan Leveransier
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
                filter === cat
                  ? "bg-slate-900 text-sky-400 shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p, idx) => (
            <div 
              key={idx}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img 
                  src={p.image} 
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <span className="absolute top-3 right-3 bg-slate-900/90 text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h4 className="font-sans font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors">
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

      </div>
    </section>
  );
};