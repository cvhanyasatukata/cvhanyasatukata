"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export const FaqSection: React.FC = () => {
  const faqs = [
    {
      q: "Apakah saya membutuhkan kartu kredit untuk memulai uji coba?",
      a: "Tidak sama sekali. Anda dapat mendaftar dan mencoba seluruh fitur secara gratis selama 14 hari tanpa perlu memasukkan rincian kartu kredit.",
    },
    {
      q: "Apakah data bisnis dan transaksi kami aman?",
      a: "Sangat aman. Seluruh data dienkripsi dengan standar AES-256 dan protokol SSL/TLS. Kami juga mematuhi regulasi privasi internasional dan melakukan backup multi-zona otomatis secara harian.",
    },
    {
      q: "Dapatkah saya mengganti atau membatalkan paket langganan sewaktu-waktu?",
      a: "Tentu saja. Anda memiliki fleksibilitas penuh untuk upgrade, downgrade, atau membatalkan paket langganan kapan saja melalui menu pengaturan akun tanpa biaya penalti.",
    },
    {
      q: "Berapa lama proses implementasi dan integrasi ke sistem yang sudah ada?",
      a: "Mayoritas pengguna kami dapat melakukan setup awal hanya dalam waktu kurang dari 5 menit berkat sistem wizard terpandu kami dan integrasi 1-klik.",
    },
    {
      q: "Apakah ada pelatihan atau bantuan tim saat kami mulai menggunakan platform?",
      a: "Ya! Kami menyediakan dokumentasi lengkap, panduan video interaktif, serta tim customer care yang selalu siap membantu Anda setiap hari kerja melalui Live Chat dan WhatsApp.",
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <HelpCircle className="h-3.5 w-3.5" />
            Tanya Jawab
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Temukan jawaban cepat seputar cara kerja, harga, keamanan, dan dukungan kami.
          </p>
        </div>

        {/* Accordion List */}
        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border/80 rounded-xl px-5 py-1 bg-card shadow-sm hover:border-indigo-400/50 transition-colors"
            >
              <AccordionTrigger className="text-left font-semibold text-base sm:text-lg hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 pt-1">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  );
};