"use client";

import React, { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

const Proyek: React.FC = () => {
  const [filter, setFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  const projects = [
    { title: "Pembangunan Gedung Perkantoran 10 Lantai", category: "Kontraktor", location: "Jakarta Pusat", year: "2025", status: "Selesai", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80" },
    { title: "Suplai Material Agregat Proyek Tol Trans Sumatera", category: "Leveransier", location: "Lampung", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=700&q=80" },
    { title: "Pusat Uji Kompetensi & Sertifikasi BNSP", category: "Sertifikasi", location: "Banda Aceh", year: "2025", status: "Selesai", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80" },
    { title: "Pengadaan Crane 100 Ton Tambang Batu Bara", category: "Leveransier", location: "Kalimantan Selatan", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Rumah Sakit Tipe B Regional", category: "Kontraktor", location: "Semarang", year: "2025", status: "Berlangsung", image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=700&q=80" },
    { title: "Renovasi Kawasan Pabrik & Gudang Industri", category: "Kontraktor", location: "Banten", year: "2023", status: "Selesai", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80" },
    { title: "Pembangunan Mall & Pusat Perbelanjaan", category: "Kontraktor", location: "Medan", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=700&q=80" },
    { title: "Jembatan Penyeberangan di Jalur Nasional", category: "Kontraktor", location: "Aceh Besar", year: "2025", status: "Berlangsung", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80" },
    { title: "Suplai Besi Beton Apartemen 30 Lantai", category: "Leveransier", location: "Surabaya", year: "2025", status: "Berlangsung", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80" },
    { title: "Pelatihan & Uji K3 Konstruksi Batch II", category: "Sertifikasi", location: "Jakarta", year: "2025", status: "Selesai", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&q=80" },
    { title: "Desain & Pembangunan Guest House Modern", category: "Arsitektur", location: "Banda Aceh", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80" },
    { title: "Pengadaan Excavator & Dump Truck Proyek", category: "Leveransier", location: "Sumatera Utara", year: "2024", status: "Selesai", image: "https://images.unsplash.com/photo-1565791444011-69c2505d5477?auto=format&fit=crop&w=700&q=80" },
  ];

  const categories = ["Semua", "Kontraktor", "Leveransier", "Sertifikasi", "Konstruksi", "Arsitektur"];

  const filteredProjects = projects.filter(p => {
    const matchCategory = filter === "Semua" || p.category === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <PageLayout>
      <PageHeader 
        title="Portofolio Proyek" 
        subtitle="Galeri lengkap proyek konstruksi, leveransier, dan aktivitas sertifikasi yang telah kami selesaikan dengan hasil terbaik."
        breadcrumb="PROYEK"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Filter & Search */}
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-between mb-10">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
                    filter === cat ? "bg-slate-900 text-sky-400 shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Cari proyek / lokasi..." 
                className="pl-9 h-10" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 max-w-3xl">
            {[
              { label: "Total Proyek", value: "150+", color: "text-sky-600" },
              { label: "Kontraktor", value: "85+", color: "text-sky-600" },
              { label: "Leveransier", value: "40+", color: "text-sky-600" },
              { label: "Sertifikasi", value: "25+", color: "text-sky-600" },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
                <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                <p className="text-[10px] font-bold uppercase text-slate-500 tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p, idx) => (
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
          
          {filteredProjects.length === 0 && (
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
