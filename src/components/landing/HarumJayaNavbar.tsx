"use client";

import React, { useState } from "react";
import { 
  Home, 
  Users, 
  FolderKanban, 
  Wrench, 
  Truck, 
  GraduationCap, 
  Newspaper, 
  ChevronDown, 
  Search,
  Menu,
  X
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  return (
    <nav className="bg-[#111827] text-white sticky top-0 z-40 shadow-lg border-b border-sky-500/20">
      <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between h-12">
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
          
          <a href="#" className="flex items-center gap-1.5 px-3 py-3 text-sky-400 hover:text-sky-300 transition-colors uppercase">
            <Home className="w-4 h-4 text-sky-400" />
            <span>HOME</span>
          </a>

          {/* PERUSAHAAN */}
          <div className="relative group">
            <a href="#tentang" className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
              <span>PERUSAHAAN</span>
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
            </a>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#0f172a] text-slate-200 w-52 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b">
              <a href="#tentang" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Tentang Kami</a>
              <a href="#visi-misi" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Visi &amp; Misi</a>
              <a href="#struktur" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Struktur Manajemen</a>
              <a href="#sertifikasi" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Legalitas &amp; Sertifikasi</a>
            </div>
          </div>

          {/* KONTRAKTOR */}
          <a href="#proyek" className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
            <span>PROYEK</span>
            <FolderKanban className="w-3.5 h-3.5 text-sky-400" />
          </a>

          {/* LEVERANSIER & LAYANAN */}
          <a href="#layanan" className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
            <span>LEVERANSIER &amp; JASA</span>
            <Truck className="w-3.5 h-3.5 text-sky-400" />
          </a>

          {/* SERTIFIKASI & PELATIHAN */}
          <div className="relative group">
            <button onClick={onOpenRegister} className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
              <span>SERTIFIKASI BNSP</span>
              <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#0f172a] text-slate-200 w-60 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b">
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Sertifikasi Kompetensi Kerja (SKK)</button>
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Pelatihan Ahli K3 Konstruksi</button>
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Bimtek Sipil &amp; Leveransier</button>
            </div>
          </div>

          {/* BERITA */}
          <div className="relative group">
            <a href="#berita" className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
              <span>NEWS</span>
              <Newspaper className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
            </a>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#0f172a] text-slate-200 w-44 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b">
              <a href="#berita" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Berita &amp; Update</a>
              <a href="#berita" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Aktivitas Lapangan</a>
            </div>
          </div>

        </div>

        {/* Right Search Input */}
        <div className="hidden sm:block">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              type="text"
              placeholder="Cari layanan, material..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 text-slate-200 text-xs px-3 py-1.5 pr-8 rounded border border-slate-700 focus:outline-none focus:border-sky-500 w-44 md:w-52 transition-all placeholder:text-slate-500"
            />
            <button type="submit" className="absolute right-2 text-slate-400 hover:text-sky-400">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Mobile menu hamburger toggle */}
        <div className="lg:hidden flex items-center justify-between w-full">
          <span className="font-bold text-xs uppercase text-sky-400">HANYA SATU KATA</span>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f172a] border-t border-slate-800 px-4 py-4 space-y-2 text-sm">
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sky-400 font-semibold">HOME</a>
          <a href="#tentang" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PERUSAHAAN</a>
          <a href="#proyek" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PROYEK KONTRAKTOR</a>
          <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">LEVERANSIER &amp; MATERIAL</a>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenRegister(); }} 
            className="block text-left w-full py-1.5 text-sky-400 font-semibold"
          >
            SERTIFIKASI KOMPETENSI (BNSP)
          </button>
          <a href="#berita" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">NEWS &amp; ARTIKEL</a>
          
          <form onSubmit={handleSearch} className="relative pt-2">
            <input
              type="text"
              placeholder="Cari pengadaan & jasa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 text-xs px-3 py-2 rounded border border-slate-700 focus:outline-none"
            />
          </form>
        </div>
      )}
    </nav>
  );
};