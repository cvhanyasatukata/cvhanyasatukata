"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: "Rian Pratama",
      role: "Chief Operating Officer",
      company: "RetailCraft Indonesia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      content: "Sejak mengimplementasikan CV Hanya Satu Kata, tim kami menghemat lebih dari 15 jam kerja setiap minggunya. Otomasinya luar biasa stabil dan dashboardnya sangat intuitif.",
      rating: 5,
    },
    {
      name: "Siti Rahmawati",
      role: "Head of Growth & Marketing",
      company: "FinTech Maju",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      content: "Fitur AI Copilot-nya mengubah cara kami membaca data pelanggan. Kami berhasil menaikkan rasio konversi hingga 35% hanya dalam kurun waktu 2 bulan pertama.",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      role: "Founder & CTO",
      company: "Nusantara Digital Labs",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      content: "Kecepatan integrasi API dan customer support yang responsif membuat proses migrasi sistem kami berjalan mulus tanpa downtime sama sekali.",
      rating: 5,
    },
  ];

  return (
    <section id="testimoni" className="py-20 lg:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            Kisah Sukses
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Dicintai oleh Ribuan Pemimpin Bisnis
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Simak pengalaman langsung dari mereka yang telah merevolusi cara kerja tim mereka bersama kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-all flex flex-col justify-between relative"
            >
              <Quote className="h-10 w-10 text-indigo-500/15 absolute top-6 right-6 pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-muted-foreground text-sm sm:text-base italic leading-relaxed mb-6">
                  "{t.content}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                <Avatar className="h-11 w-11 border border-border">
                  <AvatarImage src={t.avatar} alt={t.name} />
                  <AvatarFallback className="bg-indigo-600 text-white font-bold">
                    {t.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-sm text-foreground">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.role} - <span className="text-indigo-600 dark:text-indigo-400 font-medium">{t.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};