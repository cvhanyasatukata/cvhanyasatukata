"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Newspaper, Bell, Calendar, Clock, Sparkles, CheckCircle, Users, FileText, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dataStore, useSupabaseData, NewsItem } from "@/lib/dataStore";
import { useSearchParams } from "react-router-dom";

const News: React.FC = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "all";
  const { data: news, loading } = useSupabaseData<NewsItem>(() => dataStore.getNews(), ["news"]);

  const publishedNews = news.filter((n) => n.published);
  
  // Filter news based on tab
  const filteredNews = tab === "all" ? publishedNews : publishedNews.filter(item => {
    const category = item.category.toLowerCase();
    if (tab === "corporate-social-responsibility") return category.includes("csr") || category.includes("social responsibility");
    if (tab === "kegiatan") return category.includes("kegiatan") || category.includes("activity");
    if (tab === "galeri") return category.includes("galeri") || category.includes("gallery");
    return true;
  });
  
  // Get tab title and icon
  const getTabInfo = () => {
    switch (tab) {
      case "corporate-social-responsibility":
        return { title: "Corporate Social Responsibility", icon: Users, description: "Berita tentang program CSR dan tanggung jawab sosial perusahaan" };
      case "kegiatan":
        return { title: "Kegiatan", icon: FileText, description: "Berita tentang aktivitas dan kegiatan operasional" };
      case "galeri":
        return { title: "Galeri", icon: FolderKanban, description: "Berita tentang dokumentasi dan galeri foto" };
      default:
        return { title: "Berita & Update Terkini", icon: Newspaper, description: "Informasi terbaru seputar aktivitas, proyek, dan pencapaian CV Hanya Satu Kata dalam industri konstruksi & leveransier." };
    }
  };
  
  const tabInfo = getTabInfo();
  const TabIcon = tabInfo.icon;

  return (
      <PageLayout>
        <PageHeader
          title={tabInfo.title}
          subtitle={tabInfo.description}
          breadcrumb="NEWS"
        />
  
        {/* Tab Navigation */}
        <section className="py-6 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => window.location.href = "/news"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === "all"
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-600 border border-slate-200"
                }`}
              >
                <Newspaper className="w-4 h-4 inline mr-1" /> Semua
              </button>
              <button
                onClick={() => window.location.href = "/news?tab=corporate-social-responsibility"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === "corporate-social-responsibility"
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-600 border border-slate-200"
                }`}
              >
                <Users className="w-4 h-4 inline mr-1" /> CSR
              </button>
              <button
                onClick={() => window.location.href = "/news?tab=kegiatan"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === "kegiatan"
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-600 border border-slate-200"
                }`}
              >
                <FileText className="w-4 h-4 inline mr-1" /> Kegiatan
              </button>
              <button
                onClick={() => window.location.href = "/news?tab=galeri"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === "galeri"
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-600 border border-slate-200"
                }`}
              >
                <FolderKanban className="w-4 h-4 inline mr-1" /> Galeri
              </button>
            </div>
          </div>
        </section>
  
        <section className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            {loading && news.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">Memuat berita...</div>
            ) : filteredNews.length === 0 ? (
              <div className="max-w-3xl mx-auto text-center">
                <div className="relative inline-block">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 flex items-center justify-center mb-6 border-2 border-slate-300 shadow-inner">
                    <TabIcon className="w-12 h-12" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-md animate-pulse">
                    <Bell className="w-4 h-4" />
                  </div>
                </div>
  
                <h2 className="text-3xl sm:text-4xl font-sans font-black text-slate-900 mt-2">
                  {tabInfo.title}
                  <span className="block text-2xl sm:text-3xl text-red-500 mt-1">Belum Tersedia</span>
                </h2>
                <p className="text-slate-600 text-base mt-4 leading-relaxed max-w-xl mx-auto">
                  Saat ini belum ada berita untuk kategori <strong className="text-sky-600">{tabInfo.title}</strong>. Tim redaksi kami tengah menyiapkan update terbaru.
                </p>
  
                <div className="mt-8 inline-flex items-center gap-3 bg-red-50 border border-red-200 rounded-full px-5 py-2.5">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span className="text-xs font-semibold text-red-700">
                    Berita & Update Segera Hadir
                  </span>
                </div>
  
                <div className="my-10 flex items-center gap-4 max-w-md mx-auto">
                  <div className="flex-1 h-px bg-slate-200" />
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  <div className="flex-1 h-px bg-slate-200" />
                </div>
  
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                  {[
                    { icon: Calendar, label: "Pengumuman", ready: false },
                    { icon: Sparkles, label: "Artikel", ready: false },
                    { icon: Newspaper, label: "Liputan", ready: false },
                    { icon: Bell, label: "Event", ready: false },
                  ].map((cat, i) => {
                    const Icon = cat.icon;
                    return (
                      <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 text-center opacity-60">
                        <Icon className="w-5 h-5 mx-auto text-slate-400 mb-2" />
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          {cat.label}
                        </p>
                        <p className="text-[10px] text-red-400 mt-1 font-semibold">Belum Tersedia</p>
                      </div>
                    );
                  })}
                </div>
  
                <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl p-6 max-w-xl mx-auto">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Tetap kunjungi halaman ini untuk mendapatkan informasi terbaru tentang aktivitas dan pencapaian CV Hanya Satu Kata. Ikuti kami di media sosial untuk update tercepat.
                  </p>
                </div>
              </div>
            ) : (
              <div className="max-w-4xl mx-auto space-y-6">
                {filteredNews.map((item) => (
                  <article key={item.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-md bg-sky-50 border border-sky-100 text-sky-700 text-xs font-semibold">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.date}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {item.author}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">{item.excerpt}</p>
                    {item.content && (
                      <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-4 border border-slate-200">
                        {item.content}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </PageLayout>
    );
  };

export default News;
