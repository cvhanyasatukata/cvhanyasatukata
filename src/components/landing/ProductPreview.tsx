"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Check, 
  Sparkles, 
  BarChart2, 
  Shield, 
  Zap, 
  Send, 
  MessageSquare,
  FileSpreadsheet
} from "lucide-react";

interface ProductPreviewProps {
  onOpenDemo: () => void;
}

export const ProductPreview: React.FC<ProductPreviewProps> = ({ onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "ai" | "automation">("dashboard");

  return (
    <section id="solusi" className="py-20 bg-muted/40 border-y border-border/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Solusi Terpadu
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Satu Aplikasi, Kemudahan Tak Terbatas
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Pilih cara Anda menggunakan platform kami untuk mempercepat alur kerja harian.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-8">
          <div className="p-1.5 bg-background border border-border rounded-xl flex gap-1 shadow-sm max-w-md w-full">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                activeTab === "dashboard"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dashboard Analitik
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                activeTab === "ai"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              AI Copilot
            </button>
            <button
              onClick={() => setActiveTab("automation")}
              className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                activeTab === "automation"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Otomasi Alur Kerja
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg">
          
          <div className="lg:col-span-5 space-y-6">
            {activeTab === "dashboard" && (
              <>
                <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
                  <BarChart2 className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold">Pantau Setiap Metrik Penting Tanpa Hambatan</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Dapatkan gambaran menyeluruh tentang performa kampanye, konversi penjualan, dan retensi pelanggan dalam visualisasi interaktif yang mudah dipahami.
                </p>
                <ul className="space-y-2.5 text-sm">
                  {["Laporan otomatis terkirim ke email setiap pagi", "Filter lanjutan berdasarkan demografi & waktu", "Ekspor data dalam format PDF, CSV, atau Excel"].map((text, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {activeTab === "ai" && (
              <>
                <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-950 text-violet-600 flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold">AI Assistant Siap Jawab & Eksekusi Perintah</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ketik pertanyaan dalam bahasa sehari-hari. Asisten pintar akan langsung menganalisis data, membuatkan draf strategi, hingga mengeksekusi tindakan otomatis.
                </p>
                <ul className="space-y-2.5 text-sm">
                  {["Rekomendasi tindakan berbasis prediksi data masa lalu", "Pembuatan konten promosi & email marketing instan", "Deteksi anomali fraud atau penurunan performa"].map((text, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {activeTab === "automation" && (
              <>
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold">Hilangkan Pekerjaan Repetitif Tanpa Coding</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Bangun alur kerja pintar seperti mengirim pesan notifikasi WhatsApp otomatis saat pesanan masuk atau membuat invoice otomatis saat pembayaran sukses.
                </p>
                <ul className="space-y-2.5 text-sm">
                  {["Template alur kerja siap pakai untuk berbagai industri", "Konektor ke 100+ software SaaS terkemuka", "Logging aktivitas lengkap & pencegahan error otomatis"].map((text, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <Button onClick={onOpenDemo} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Coba Fitur Ini Sekarang
            </Button>
          </div>

          <div className="lg:col-span-7 rounded-xl bg-neutral-900 text-white p-6 sm:p-8 shadow-inner border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono text-neutral-400">
                  {activeTab === "dashboard" ? "analytics_module.tsx" : activeTab === "ai" ? "ai_engine_v2.prompt" : "workflow_trigger.json"}
                </span>
              </div>
              <span className="text-xs text-neutral-400 font-mono">Live Demo</span>
            </div>

            {activeTab === "dashboard" && (
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-lg bg-neutral-800/80 border border-neutral-700">
                  <div className="text-xs text-neutral-400">Total Transaksi Selesai</div>
                  <div className="text-2xl font-bold text-emerald-400 mt-1">Rp 892.400.000</div>
                  <div className="w-full bg-neutral-700 h-2 rounded-full mt-3 overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[78%]" />
                  </div>
                  <div className="text-[11px] text-neutral-400 mt-2 flex justify-between">
                    <span>Target Kuartal: 78% Tercapai</span>
                    <span className="text-emerald-400">+12% vs Q3</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-neutral-800/60 border border-neutral-700/80">
                    <div className="text-xs text-neutral-400">Pengunjung Baru</div>
                    <div className="text-lg font-bold text-white mt-1">+45,210</div>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-800/60 border border-neutral-700/80">
                    <div className="text-xs text-neutral-400">Tingkat Retensi</div>
                    <div className="text-lg font-bold text-white mt-1">94.2%</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-xs sm:text-sm text-neutral-200">
                  <span className="text-indigo-400 font-semibold">User:</span> Buatkan ringkasan penjualan minggu ini dan strategi promosi flash sale besok.
                </div>
                <div className="p-3.5 rounded-lg bg-indigo-950/60 border border-indigo-800/60 text-xs sm:text-sm text-indigo-200 space-y-2">
                  <div className="flex items-center gap-1.5 font-semibold text-indigo-300">
                    <Sparkles className="h-4 w-4" /> AI Copilot:
                  </div>
                  <p>1. Penjualan naik 28% berkat lonjakan kategori elektronik.</p>
                  <p>2. Rekomendasi: Luncurkan voucher potongan 15% pada pukul 12.00 - 14.00 WIB untuk segmen pengguna loyal.</p>
                </div>
              </div>
            )}

            {activeTab === "automation" && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-xs">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-400" />
                    <span>Trigger: Pembayaran Pelanggan Terkonfirmasi</span>
                  </div>
                  <span className="text-emerald-400 font-semibold">Aktif</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-xs">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-emerald-400" />
                    <span>Action 1: Kirim Resi & Faktur via WhatsApp</span>
                  </div>
                  <span className="text-emerald-400 font-semibold">Terkirim instan</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-xs">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="h-4 w-4 text-blue-400" />
                    <span>Action 2: Update database inventory & log keuangan</span>
                  </div>
                  <span className="text-emerald-400 font-semibold">Sukses</span>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};