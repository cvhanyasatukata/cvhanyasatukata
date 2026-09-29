"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Star, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Layers,
  BarChart3
} from "lucide-react";
import confetti from "canvas-confetti";

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo }) => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onOpenDemo();
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-12 left-10 w-72 h-72 bg-blue-400/10 blur-[90px] rounded-full -z-10 pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-medium text-indigo-700 dark:text-indigo-300 shadow-sm animate-pulse">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Fitur Baru CV Hanya Satu Kata v2.0 Telah Rilis</span>
            <span className="hidden sm:inline text-indigo-400">|</span>
            <span className="hidden sm:inline underline font-semibold cursor-pointer" onClick={onOpenDemo}>Pelajari Selengkapnya</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.15]">
            Tingkatkan Produktivitas Bisnis dengan{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
              Platform Cerdas
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Kelola operasional, analisis performa secara real-time, dan otomasi alur kerja Anda dalam satu platform terpadu yang modern dan aman.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2 w-full sm:w-auto">
            <Button 
              size="lg" 
              onClick={triggerConfetti}
              className="w-full sm:w-auto h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base shadow-lg shadow-indigo-600/30 gap-2 hover:scale-[1.02] transition-transform"
            >
              Mulai Uji Coba Gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onOpenDemo}
              className="w-full sm:w-auto h-12 px-7 font-medium text-base gap-2 border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Play className="h-4 w-4 fill-current text-indigo-600" />
              Tonton Demo (2 Menit)
            </Button>
          </div>

          {/* Key Checklist & Trust Points */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 pt-4 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Gratis 14 Hari Tanpa Kartu Kredit</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Setup Cepat &lt; 5 Menit</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Enkripsi Standar Perbankan</span>
            </div>
          </div>

        </div>

        {/* App Dashboard Mockup Preview */}
        <div className="mt-12 sm:mt-16 relative mx-auto max-w-5xl">
          <div className="rounded-2xl p-2 sm:p-3 bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent border border-indigo-200/50 dark:border-indigo-800/40 shadow-2xl shadow-indigo-500/10">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-inner">
              
              {/* Browser bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="text-xs text-muted-foreground font-mono bg-background px-4 py-1 rounded-md border border-border/60">
                  cv-hanyasatukata.com/dashboard
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Online</span>
                </div>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="p-4 sm:p-6 lg:p-8 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-6">
                
                {/* Stats row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Total Pendapatan</p>
                      <h4 className="text-xl sm:text-2xl font-bold mt-1">Rp 148.500.000</h4>
                      <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                        <TrendingUp className="h-3 w-3" /> +24.8% bln ini
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 flex items-center justify-center">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Pengguna Aktif</p>
                      <h4 className="text-xl sm:text-2xl font-bold mt-1">12,450</h4>
                      <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                        <TrendingUp className="h-3 w-3" /> +18.2% bln ini
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center">
                      <Users className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Efisiensi Alur Kerja</p>
                      <h4 className="text-xl sm:text-2xl font-bold mt-1">99.4%</h4>
                      <span className="text-xs text-indigo-600 font-semibold flex items-center gap-1 mt-1">
                        <ShieldCheck className="h-3 w-3" /> Teroptimasi
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
                      <Layers className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                {/* Main chart simulation */}
                <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold text-sm">Grafik Pertumbuhan Penjualan & Konversi</h5>
                      <p className="text-xs text-muted-foreground">Data real-time disinkronisasi setiap 10 detik</p>
                    </div>
                    <Badge variant="secondary" className="text-xs font-normal">Real-time Stream</Badge>
                  </div>
                  
                  {/* Bars visualization */}
                  <div className="h-44 sm:h-52 w-full flex items-end gap-2 sm:gap-4 pt-6 px-2">
                    {[40, 65, 45, 80, 55, 90, 75, 95, 85, 100, 92, 110].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        <div 
                          style={{ height: `${(val / 110) * 100}%` }} 
                          className="w-full rounded-t-md bg-gradient-to-t from-indigo-600 to-violet-400 group-hover:from-indigo-500 group-hover:to-violet-300 transition-all duration-300"
                        />
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"][idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};