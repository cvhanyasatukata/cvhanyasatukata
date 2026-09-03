"use client";

import React, { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const News: React.FC = () => {
  const [search, setSearch] = useState("");

  const featuredNews = {
    title: "CV Hanya Satu Kata Resmi Lolos Verifikasi BNSP untuk 12 Skema Uji Kompetensi Baru",
    date: "12 Agustus 2026",
    author: "Admin HSK",
    category: "Sertifikasi",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Kabar gembira! CV Hanya Satu Kata kini mendapatkan perluasan lisensi dari BNSP untuk menyelenggarakan uji kompetensi pada 12 skema tambahan di bidang konstruksi dan bangunan gedung. Hal ini semakin memantapkan posisi kami sebagai salah satu LSP terpercaya di Indonesia."
  };

  const newsList = [
    { title: "Suplai Material Proyek Strategis Nasional: Komitmen Tepat Waktu", date: "05 Agustus 2026", author: "Tim Redaksi", category: "Leveransier", image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=600&q=80" },
    { title: "Penerapan Sistem Manajemen K3 Modern di Seluruh Proyek", date: "28 Juli 2026", author: "HSK Safety Dept", category: "Konstruksi", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80" },
    { title: "Pelatihan Drafter BIM untuk Mahasiswa Teknik Sipil Aceh", date: "20 Juli 2026", author: "Admin HSK", category: "Pelatihan", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80" },
    { title: "Kolaborasi dengan Instansi Pemerintah untuk Infrastruktur Aceh", date: "14 Juli 2026", author: "Tim CSR", category: "Proyek", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" },
    { title: "Tips Memilih Material Konstruksi Berkualitas SNI", date: "02 Juli 2026", author: "Ahli Material", category: "Artikel", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" },
    { title: "Workshop Manajemen Proyek Konstruksi Berstandar ISO", date: "20 Juni 2026", author: "Tim Diklat", category: "Pelatihan", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" },
  ];

  const filteredNews = newsList.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout>
      <PageHeader 
        title="Berita & Update Terkini" 
        subtitle="Informasi terbaru seputar aktivitas, proyek, dan pencapaian CV Hanya Satu Kata dalam industri konstruksi & leveransier."
        breadcrumb="NEWS"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Cari berita / kategori..." 
              className="pl-11 h-11" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Featured News */}
          <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="lg:col-span-7 h-72 lg:h-auto overflow-hidden">
              <img src={featuredNews.image} className="w-full h-full object-cover" alt={featuredNews.title} />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
              <span className="inline-block w-fit text-[10px] font-bold uppercase tracking-wider bg-sky-600 text-white px-3 py-1 rounded-full mb-3">FEATURED • {featuredNews.category}</span>
              <h2 className="font-sans font-black text-xl sm:text-2xl text-slate-900 leading-snug">
                {featuredNews.title}
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {featuredNews.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-5 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-sky-600" /> {featuredNews.date}</span>
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-sky-600" /> {featuredNews.author}</span>
              </div>
              <button className="mt-5 inline-flex items-center gap-2 text-sky-600 font-bold text-xs uppercase hover:gap-3 transition-all">
                Baca Selengkapnya <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* News Grid */}
          <h3 className="font-sans font-black text-xl text-slate-900 mb-6 border-b-2 border-sky-500 pb-2 inline-block">Berita Lainnya</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((n, idx) => (
              <div key={idx} className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-500 transition-all">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <span className="absolute top-3 right-3 bg-slate-900/90 text-sky-400 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-700">
                    {n.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mb-2">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {n.date}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {n.author}</span>
                  </div>
                  <h4 className="font-sans font-bold text-sm sm:text-base text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                    {n.title}
                  </h4>
                  <button className="mt-3 inline-flex items-center gap-1 text-sky-600 font-bold text-[11px] uppercase hover:gap-2 transition-all">
                    Baca <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Tidak ada berita yang cocok dengan pencarian Anda.</p>
            </div>
          )}

        </div>
      </section>
    </PageLayout>
  );
};

export default News;
