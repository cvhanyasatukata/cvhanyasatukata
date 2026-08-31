"use client";

import React, { useState } from "react";
import { FolderKanban, MapPin } from "lucide-react";

export const HarumJayaProjects: React.FC = () => {
  const [filter, setFilter] = useState("Semua");

  const projects = [
    {
      title: "Gedung Pusat Pelayanan Terpadu",
      category: "Gedung",
      location: "Banda Aceh",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pusat Diklat & Uji Kompetensi BNSP",
      category: "Pendidikan",
      location: "Aceh Besar",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Harum Jaya Residence & Guest House",
      category: "Akomodasi",
      location: "Banda Aceh",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Jembatan & Akses Jalan Wilayah Timur",
      category: "Infrastruktur",
      location: "Aceh",
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Renovasi Arsitektur Perkantoran Modern",
      category: "Arsitektur",
      location: "Medan",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pembangunan Rumah Sakit & Fasilitas Medis",
      category: "Gedung",
      location: "Banda Aceh",
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const categories = ["Semua", "Gedung", "Arsitektur", "Infrastruktur", "Akomodasi"];

  const filteredProjects = filter === "Semua" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="proyek" className="py-16 bg-white border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#c8232c] font-bold text-xs uppercase tracking-widest">
            PORTOFOLIO TERBARU
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-gray-900 mt-1">
            Galeri Proyek Konstruksi & Arsitektur
          </h2>
          <div className="w-20 h-1 bg-[#c8232c] mx-auto mt-3 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
                filter === cat
                  ? "bg-[#243342] text-amber-400 shadow"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all"
            >
              <div className="relative h-52 overflow-hidden bg-gray-100">
                <img 
                  src={p.image} 
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <span className="absolute top-3 right-3 bg-[#243342]/90 text-amber-400 text-[11px] font-bold px-2.5 py-1 rounded">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h4 className="font-serif font-bold text-base text-gray-900 group-hover:text-[#c8232c] transition-colors">
                  {p.title}
                </h4>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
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