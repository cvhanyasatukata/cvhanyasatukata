"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProyekContent } from "@/hooks/useProyekContent";

const Proyek: React.FC = () => {
  const projects = useProyekContent();

  return (
    <PageLayout>
      <PageHeader
        title="Portofolio Proyek"
        subtitle="Galeri lengkap proyek konstruksi, leveransier, dan aktivitas sertifikasi yang telah kami selesaikan dengan hasil terbaik."
        breadcrumb="PROYEK"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          {projects.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Belum ada proyek.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <div key={p.id} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all">
                    <div className="relative h-52 overflow-hidden">
                      {/* Project icon will be rendered based on category */}
                      <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                        <span className="bg-slate-900/90 text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">{p.kategori}</span>
                        <span className={`${p.status === "selesai" ? "bg-emerald-600/95" : "bg-amber-500/95"} text-white text-[11px] font-bold px-2.5 py-1 rounded-md`}>{p.status}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="font-sans font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                        {p.judul}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-sky-600" />
                        <span>{p.lokasi}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {projects.length === 0 && (
                <div className="text-center py-12 text-slate-500 text-sm">
                  <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Belum ada proyek.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Proyek;