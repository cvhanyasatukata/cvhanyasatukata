"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface PricingSectionProps {
  onOpenDemo: (planName?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenDemo }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const handleSelectPlan = (plan: string) => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    });
    onOpenDemo(plan);
  };

  const plans = [
    {
      name: "Starter",
      description: "Cocok untuk UMKM, perorangan, atau tim kecil yang baru merintis digitalisasi.",
      priceMonthly: "Rp 149.000",
      priceAnnual: "Rp 119.000",
      period: "/bulan",
      highlight: false,
      buttonText: "Mulai Gratis 14 Hari",
      features: [
        "Hingga 5 Anggota Tim",
        "Dashboard Analitik Standar",
        "Otomasi hingga 500 tasks/bln",
        "Integrasi WhatsApp & Email",
        "Dukungan Komunitas & Email",
      ],
    },
    {
      name: "Professional",
      badge: "Paling Populer",
      description: "Pilihan ideal untuk bisnis berkembang yang butuh efisiensi dan fitur AI lengkap.",
      priceMonthly: "Rp 499.000",
      priceAnnual: "Rp 399.000",
      period: "/bulan",
      highlight: true,
      buttonText: "Coba Paket Pro",
      features: [
        "Hingga 20 Anggota Tim",
        "Dashboard Real-time & Custom Widget",
        "Otomasi Tak Terbatas",
        "AI Assistant & Prediksi Penjualan",
        "Ekspor Laporan Khusus",
        "Prioritas Customer Support 24/7",
      ],
    },
    {
      name: "Enterprise",
      description: "Solusi kustom dengan keamanan tingkat tinggi untuk korporasi dan skala besar.",
      priceMonthly: "Rp 1.499.000",
      priceAnnual: "Rp 1.199.000",
      period: "/bulan",
      highlight: false,
      buttonText: "Hubungi Sales",
      features: [
        "Jumlah Anggota Tim Tak Terbatas",
        "Dedicated Account Manager",
        "Integrasi Sistem Kustom (API)",
        "SLA Uptime Garansi 99.9%",
        "Server Lokal & Kustomisasi Domain",
        "Pelatihan Tim Khusus & Onboarding",
      ],
    },
  ];

  return (
    <section id="harga" className="py-20 lg:py-28 bg-muted/30 border-y border-border/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Pilihan Paket
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Investasi Terjangkau, Hasil Maksimal
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Pilih paket yang paling sesuai dengan kebutuhan pertumbuhan bisnis Anda saat ini.
          </p>

          {/* Billing Switch */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <span className={`text-sm font-medium ${!isAnnual ? "text-foreground font-semibold" : "text-muted-foreground"}`}>
              Bulanan
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle Annual Billing"
              className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
                isAnnual ? "bg-indigo-600" : "bg-neutral-300 dark:bg-neutral-700"
              }`}
            >
              <div
                className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
                  isAnnual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? "text-foreground font-semibold" : "text-muted-foreground"}`}>
              Tahunan
            </span>
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-none font-bold text-xs">
              Hemat 20%
            </Badge>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all flex flex-col justify-between relative ${
                plan.highlight
                  ? "bg-card border-2 border-indigo-600 shadow-xl shadow-indigo-600/10 scale-100 lg:-translate-y-2"
                  : "bg-card border border-border shadow-sm hover:shadow-md"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-xs text-muted-foreground mt-2 min-h-[36px]">{plan.description}</p>

                <div className="mt-6 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-foreground">
                      {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                    </span>
                    <span className="text-xs text-muted-foreground">{plan.period}</span>
                  </div>
                  {isAnnual && (
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                      Ditagih tahunan (Lebih hemat)
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-border/60">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Termasuk fitur:</p>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                      <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-border/40">
                <Button
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full font-semibold transition-all ${
                    plan.highlight
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25"
                      : "bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-foreground"
                  }`}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};