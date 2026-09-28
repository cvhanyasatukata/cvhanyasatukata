"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap, Send, Heart } from "lucide-react";
import { showSuccess } from "@/utils/toast";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showSuccess("Terima kasih! Anda telah terdaftar untuk menerima newsletter kami.");
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-neutral-50 dark:bg-neutral-950 pt-16 pb-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-border/80">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-foreground">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
                            <Zap className="h-4 w-4" />
                          </div>
                          <span className="font-extrabold text-xl">CV Hanya Satu Kata</span>
                        </a>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Platform all-in-one cerdas untuk membantu pengelolaan operasional bisnis modern, analisis otomatis, dan peningkatan konversi penjualan.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2 flex gap-2 max-w-sm">
              <Input
                type="email"
                placeholder="Masukkan email Anda..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background"
              />
              <Button type="submit" size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-4">Produk</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#fitur" className="hover:text-foreground transition-colors">Fitur Unggulan</a></li>
              <li><a href="#solusi" className="hover:text-foreground transition-colors">AI Copilot</a></li>
              <li><a href="#solusi" className="hover:text-foreground transition-colors">Otomasi Alur Kerja</a></li>
              <li><a href="#harga" className="hover:text-foreground transition-colors">Paket & Harga</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Update Rilis v2.0</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-4">Perusahaan</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Karir <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 px-1.5 py-0.5 rounded font-bold">Hiring</span></a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blog & Artikel</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Hubungi Kami</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Program Mitra</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-4">Dukungan & Legal</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#faq" className="hover:text-foreground transition-colors">Pusat Bantuan (FAQ)</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Status Server</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Keamanan Data</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} CV Hanya Satu Kata. Hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Twitter / X</a>
            <a href="#" className="hover:text-foreground">LinkedIn</a>
            <a href="#" className="hover:text-foreground">Instagram</a>
            <a href="#" className="hover:text-foreground">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
};