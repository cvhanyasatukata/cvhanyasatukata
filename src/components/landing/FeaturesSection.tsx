"use client";

import React from "react";
import { 
  Zap, 
  ShieldCheck, 
  BarChart4, 
  Layers, 
  Bot, 
  Workflow, 
  Smartphone, 
  Clock 
} from "lucide-react";

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: "Performa Super Cepat",
      description: "Dibangun dengan arsitektur modern berkecepatan tinggi, mengurangi latency hingga 80% untuk pengalaman instan.",
      badge: "Kecepatan"
    },
    {
      icon: Bot,
      title: "Kecerdasan Buatan (AI)",
      description: "Asisten AI bawaan yang membantu analisis prediktif, merangkum data, dan memberikan rekomendasi otomatis.",
      badge: "AI Powered"
    },
    {
      icon: ShieldCheck,
      title: "Keamanan Tingkat Tinggi",
      description: "Perlindungan data end-to-end dengan sertifikasi ISO/IEC 27001 dan backup multi-zona otomatis.",
      badge: "Aman"
    },
    {
      icon: Workflow,
      title: "Otomasi Alur Kerja",
      description: "Hubungkan lebih dari 100+ aplikasi favorit Anda seperti Slack, Notion, WhatsApp, dan Google Workspace.",
      badge: "Integrasi"
    },
    {
      icon: BarChart4,
      title: "Analitik Real-time",
      description: "Visualisasi metrik penting dalam dashboard interaktif yang dapat dikustomisasi sesuai kebutuhan bisnis Anda.",
      badge: "Insight"
    },
    {
      icon: Smartphone,
      title: "Responsif & Mobile Ready",
      description: "Akses dan pantau segala aktivitas bisnis Anda kapan saja dan di mana saja melalui browser maupun mobile app.",
      badge: "Multi-Platform"
    }
  ];

  return (
    <section id="fitur" className="py-20 lg:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Fitur Utama
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Semua yang Anda Butuhkan untuk Skala Lebih Cepat
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Solusi komprehensif yang dirancang untuk mempercepat produktivitas tim, meningkatkan konversi, dan menghemat biaya operasional.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="group relative p-6 sm:p-8 rounded-2xl bg-card border border-border/80 hover:border-indigo-500/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex items-center text-xs font-medium text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  <span>Pelajari lebih lanjut &rarr;</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};