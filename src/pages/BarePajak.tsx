"use client";

import React, { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import {
  FileCheck2,
  ShieldCheck,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Search,
  Sparkles,
  FileText,
  Info,
  ChevronRight,
  Receipt,
  BadgePercent,
  Landmark,
} from "lucide-react";
import { dataStore, BarePajakItem, useSupabaseData } from "@/lib/dataStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const categoryIcons: Record<string, React.ElementType> = {
  "Pajak Pusat": Landmark,
  "Pajak Daerah": Building2,
};

const BarePajak: React.FC = () => {
  const { data: taxList, loading } = useSupabaseData<BarePajakItem>(
    () => dataStore.getBarePajak(),
    ["bare_pajak"]
  );

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedTax, setSelectedTax] = useState<BarePajakItem | null>(null);

  const categories = ["Semua", "Pajak Pusat", "Pajak Daerah"];

  const filteredTaxes = taxList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(search.toLowerCase())) ||
      (item.location && item.location.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <PageLayout>
      <PageHeader
        title="Informasi & Kepatuhan Pajak"
        subtitle="Komitmen transparansi dan ketaatan perpajakan CV Hanya Satu Kata terhadap regulasi pemerintah daerah maupun pusat."
        breadcrumb="PAJAK"
      />

      {/* Info Stats Banner */}
      <section className="bg-slate-900 text-white py-8 border-b border-slate-800">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Status Wajib Pajak</p>
                <p className="font-bold text-sm sm:text-base text-white">Taat & Aktif</p>
              </div>
            </div>

            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                <BadgePercent className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Status Usaha</p>
                <p className="font-bold text-sm sm:text-base text-white">PKP Terdaftar</p>
              </div>
            </div>

            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Receipt className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Integrasi Sistem</p>
                <p className="font-bold text-sm sm:text-base text-white">e-Faktur & DJP</p>
              </div>
            </div>

            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Pelaporan SPT</p>
                <p className="font-bold text-sm sm:text-base text-white">Tepat Waktu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-slate-50 min-h-[500px]">
        <div className="container mx-auto max-w-7xl px-4">

          {/* Controls: Search and Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            {/* Category tabs */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-sky-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari jenis pajak..."
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
              />
            </div>
          </div>

          {/* Cards Grid / Empty State */}
          {loading && taxList.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="w-8 h-8 border-3 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-slate-500 text-xs sm:text-sm">Memeriksa ketersediaan data...</p>
            </div>
          ) : filteredTaxes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-3 border border-amber-100">
                <Info className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-1.5">Data Belum Tersedia</h3>
              <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                {search
                  ? `Tidak ada data pajak yang cocok dengan kata kunci "${search}".`
                  : "Saat ini informasi rincian pajak belum tersedia atau sedang dalam proses pembaruan."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTaxes.map((item) => {
                const IconComponent = categoryIcons[item.category] || FileText;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedTax(item)}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border border-sky-100 text-sky-700 text-[11px] font-semibold">
                          <IconComponent className="w-3.5 h-3.5" />
                          {item.category}
                        </span>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {item.status || "Aktif"}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-2.5 group-hover:text-sky-600 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                        {item.description || "Kepatuhan dan pelaporan administrasi perpajakan yang dilaksanakan secara tertib sesuai regulasi."}
                      </p>
                    </div>

                    {/* Metadata footer */}
                    <div className="pt-4 border-t border-slate-100 mt-2">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{item.location || "Indonesia"}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.year || "2024 / 2025"}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sky-600 font-semibold text-xs pt-1 group-hover:translate-x-0.5 transition-transform">
                        <span>Lihat Detail Kepatuhan</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Compliance statement callout */}
          <div className="mt-12 bg-gradient-to-r from-slate-900 to-sky-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md border border-slate-800">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold mb-3 border border-sky-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                Integritas & Akuntabilitas
              </div>
              <h4 className="text-lg sm:text-xl font-bold mb-2 text-white">
                Komitmen Tertib Pajak CV Hanya Satu Kata
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Sebagai badan usaha konstruksi dan pengadaan terpercaya, seluruh transaksi, pemotongan, dan pembayaran pajak daerah maupun pusat dikelola dengan tertib melalui kanal resmi DJP Online dan Badan Pendapatan Daerah.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-3">
              <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-1" />
                <span className="text-[11px] font-semibold text-slate-200">100% Kepatuhan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Detail Pajak */}
      <Dialog open={!!selectedTax} onOpenChange={(open) => !open && setSelectedTax(null)}>
        <DialogContent className="max-w-xl bg-white p-6 sm:p-8 rounded-2xl">
          {selectedTax && (
            <div>
              <DialogHeader className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold">
                    {selectedTax.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {selectedTax.status || "Aktif"}
                  </span>
                </div>
                <DialogTitle className="text-xl font-bold text-slate-900 leading-snug">
                  {selectedTax.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500 pt-1">
                  Keterangan dan kepatuhan administrasi perpajakan
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Ringkasan
                  </p>
                  <p className="text-slate-800 leading-relaxed text-xs sm:text-sm">
                    {selectedTax.description}
                  </p>
                </div>

                {selectedTax.content && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Keterangan Detail & Regulasi
                    </p>
                    <p className="text-slate-700 leading-relaxed text-xs sm:text-sm whitespace-pre-line bg-sky-50/50 p-4 rounded-xl border border-sky-100">
                      {selectedTax.content}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Wilayah Yurisdiksi</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {selectedTax.location || "Indonesia"}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Tahun / Periode</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {selectedTax.year || "2024 / 2025"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default BarePajak;