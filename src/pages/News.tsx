"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Newspaper, Bell, Calendar, Clock, Sparkles } from "lucide-react";
import { useDataStore, defaultNews } from "@/lib/dataStore";

const News: React.FC = () => {
  const [news] = useDataStore(() => {
    if (typeof window === "undefined") return defaultNews;
    try {
      const raw = localStorage.getItem("hsk_admin_news");
      if (raw) return JSON.parse(raw);
    } catch {}
    return defaultNews;
  }, ["hsk_admin_news"]);

  const publishedNews = news.filter((n) => n.published);

  return (
    <PageLayout>
      <PageHeader
        title="Berita & Update Terkini"
        subtitle="Informasi terbaru seputar aktivitas, proyek, dan pencapaian CV Hanya Satu Kata dalam industri konstruksi & leveransier."
        breadcrumb="NEWS"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">

          {publishedNews.length > 0 ? (
            /* Tampilkan daftar berita */
            <div className="max-w-5xl mx-auto">
              <div className="space-y-6">
                {publishedNews.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-sky-300 transition-all">
                    <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-white/20 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">{item.category}</span>
                      </div>
                      <h2 className="text-lg font-bold text-white leading-snug">{item.title}</h2>
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-slate-500 mb-4">{item.date} · Oleh {item.author}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Pesan Belum Tersedia */
            <div className="max-w-3xl mx-auto text-center">
              <div className="relative inline-block">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-sky-50 to-sky-100 text-sky-600 flex items-center justify-center mb-6 border-2 border-sky-200 shadow-inner">
                  <Newspaper className="w-12 h-12" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-md animate-pulse">
                  <Bell className="w-4 h-4" />
                </div>
              </div>

              <h2 className="text-3xl sm:text-4xl font-sans font-black text-slate-900 mt-2">
                Warta & Kabar Terbaru Sedang Disiapkan
              </h2>
              <p className="text-slate-600 text-base mt-4 leading-relaxed max-w-xl mx-auto">
                Saat ini belum ada berita yang dipublikasikan. Tim redaksi kami tengah menyiapkan update terbaru seputar proyek, sertifikasi, dan pencapaian terbaru kami.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-5 py-2.5">
                <Clock className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Update berkala akan segera hadir
                </span>
              </div>

              <div className="my-10 flex items-center gap-4 max-w-md mx-auto">
                <div className="flex-1 h-px bg-slate-200" />
                <Sparkles className="w-4 h-4 text-sky-500" />
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                {[
                  { icon: Calendar, label: "Pengumuman" },
                  { icon: Sparkles, label: "Artikel" },
                  { icon: Newspaper, label: "Liputan" },
                  { icon: Bell, label: "Event" },
                ].map((cat, i) => {
                  const Icon = cat.icon;
                  return (
                    <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
                      <Icon className="w-5 h-5 mx-auto text-sky-500 mb-2" />
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">{cat.label}</p>
                      <p className="text-[10px] text-slate-400 mt-1 italic">Segera</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default News;
