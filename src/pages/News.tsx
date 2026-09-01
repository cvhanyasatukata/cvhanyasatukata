"use client";

import React, { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Calendar, User, ArrowRight, Search, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const News: React.FC = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const featuredNews = {
    title: "PT Hanya Satu Kata Resmi Lolos Verifikasi BNSP untuk 12 Skema Uji Kompetensi Baru",
    date: "12 Agustus 2026",
    author: "Admin HSK",
    category: "Sertifikasi",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Kabar gembira! PT Hanya Satu Kata kini mendapatkan perluasan lisensi dari BNSP untuk menyelenggarakan uji kompetensi pada 12 skema tambahan di bidang konstruksi dan bangunan gedung. Hal ini semakin memantapkan posisi kami sebagai salah satu LSP terpercaya di Indonesia."
  };

  const newsList = [
    { title: "Suplai Material Proyek Strategis Nasional: Komitmen Tepat Waktu", date: "05 Agustus 2026", author: "Tim Redaksi", category: "Leveransier", image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=600&q=80" },
    { title: "Penerapan Sistem Manajemen K3 Modern di Seluruh Proyek", date: "28 Juli 2026", author: "HSK Safety Dept", category: "Konstruksi", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80" },
    { title: "Pelatihan Drafter BIM untuk Mahasiswa Teknik Sipil Aceh", date: "20 Juli 2026", author: "Admin HSK", category: "Pelatihan", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80" },
    { title: "Kolaborasi dengan Instansi Pemerintah untuk Infrastruktur Aceh", date: "14 Juli 2026", author: "Tim CSR", category: "Proyek", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" },
    { title: "Tips Memilih Material Konstruksi Berkualitas SNI", date: "02 Juli 2026", author: "Ahli Material", category: "Artikel", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" },
    { title: "Rapat Koordinasi Teknis Annual: Evaluasi Kinerja & Strategi 2027", date: "25 Juni 2026", author: "Direksi", category: "Perusahaan", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80" },
  ];

  const categories = ["Semua", "Sertifikasi", "Leveransier", "Konstruksi", "Pelatihan", "Artikel", "Proyek", "Perusahaan"];

  const filteredNews = newsList.filter(n => {
    const matchCategory = activeCategory === "Semua" || n.category === activeCategory;
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <PageLayout>
      <PageHeader 
        title="Berita & Aktivitas" 
        subtitle="Ikuti kabar terkini seputar proyek konstruksi, leveransier material, sertifikasi BNSP, dan aktivitas PT Hanya Satu Kata."
        breadcrumb="NEWS"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Featured / Headline News */}
          <div className="mb-12">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden bg-slate-100">
                  <img 
                    src={featuredNews.image} 
                    alt={featuredNews.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      HEADLINE
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="bg-sky-100 text-sky-700 text-[11px] font-bold px-2.5 py-1 rounded-full border border-sky-200">{featuredNews.category}</span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5" /> {featuredNews.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <User className="w-3.5 h-3.5" /> {featuredNews.author}
                    </div>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-900 leading-snug group-hover:text-sky-600 transition-colors">
                    {featuredNews.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mt-4">
                    {featuredNews.excerpt}
                  </p>
                  <Button className="mt-6 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase w-fit px-6 h-10 shadow-md">
                    Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter & Search */}
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-between mb-8">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase transition-all ${
                    activeCategory === cat 
                      ? "bg-slate-900 text-sky-400 shadow-md" 
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Cari berita / artikel..." 
                className="pl-9 h-10" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((news, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-500 transition-all group">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-slate-900/90 text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2.5 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-sky-600" /> {news.date}</span>
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-sky-600" /> {news.author}</span>
                  </div>
                  <h3 className="font-sans font-bold text-sm text-slate-900 group-hover:text-sky-600 transition-colors leading-snug line-clamp-2">
                    {news.title}
                  </h3>
                  <Button variant="ghost" size="sm" className="mt-3 text-xs font-bold text-sky-600 hover:text-sky-700 hover:bg-sky-50 p-0 h-auto">
                    Selengkapnya <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-16 text-slate-500 space-y-2">
              <Tag className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-sm font-medium">Tidak ada berita yang ditemukan.</p>
              <p className="text-xs text-slate-400">Coba gunakan kata kunci lain atau pilih kategori berbeda.</p>
            </div>
          )}

          {/* Pagination Placeholder */}
          <div className="flex items-center justify-center gap-2 mt-12">
            <Button variant="outline" size="sm" className="h-9 w-9 p-0 text-xs font-bold" disabled>1</Button>
            <Button variant="outline" size="sm" className="h-9 w-9 p-0 text-xs font-bold">2</Button>
            <Button variant="outline" size="sm" className="h-9 w-9 p-0 text-xs font-bold">3</Button>
            <Button variant="outline" size="sm" className="h-9 px-3 text-xs font-bold">Next &rarr;</Button>
          </div>

        </div>
      </section>
    </PageLayout>
  );
};

export default News;
