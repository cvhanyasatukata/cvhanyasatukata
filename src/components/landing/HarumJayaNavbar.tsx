"use client";

import React, { useState } from "react";
import { 
  Home, 
  Users, 
  FolderKanban, 
  Wrench, 
  UserCheck, 
  GraduationCap, 
  Hotel, 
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
    <nav className="bg-[#243342] text-white sticky top-0 z-40 shadow-md">
      <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between h-12">
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
          
          <a href="#" className="flex items-center gap-1.5 px-3 py-3 text-amber-400 hover:text-amber-300 transition-colors uppercase">
            <Home className="w-4 h-4 text-amber-400" />
            <span>HOME</span>
          </a>

          {/* PERUSAHAAN */}
          <div className="relative group">
            <a href="#tentang" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
              <span>PERUSAHAAN</span>
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform" />
            </a>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#1a2530] text-gray-200 w-48 shadow-xl py-2 border-t-2 border-amber-500 rounded-b">
              <a href="#tentang" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Tentang Kami</a>
              <a href="#visi-misi" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Visi & Misi</a>
              <a href="#struktur" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Struktur Organisasi</a>
              <a href="#sertifikasi" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Legalitas & Sertifikasi</a>
            </div>
          </div>

          {/* PROYEK */}
          <a href="#proyek" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
            <span>PROYEK</span>
            <FolderKanban className="w-3.5 h-3.5 text-amber-400" />
          </a>

          {/* PELAYANAN */}
          <a href="#layanan" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
            <span>PELAYANAN</span>
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
          </a>

          {/* KARIR */}
          <div className="relative group">
            <a href="#karir" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
              <span>KARIR</span>
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform" />
            </a>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#1a2530] text-gray-200 w-44 shadow-xl py-2 border-t-2 border-amber-500 rounded-b">
              <a href="#karir" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Lowongan Kerja</a>
              <a href="#karir" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Program Magang</a>
            </div>
          </div>

          {/* PELATIHAN */}
          <div className="relative group">
            <button onClick={onOpenRegister} className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
              <span>PELATIHAN</span>
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#1a2530] text-gray-200 w-56 shadow-xl py-2 border-t-2 border-amber-500 rounded-b">
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Sertifikasi BNSP (SKK)</button>
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Pelatihan K3 Konstruksi</button>
              <button onClick={onOpenRegister} className="text-left w-full block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Bimtek Arsitektur & Sipil</button>
            </div>
          </div>

          {/* GUEST HOUSE */}
          <a href="#guesthouse" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
            <span>GUEST HOUSE</span>
            <Hotel className="w-3.5 h-3.5 text-amber-400" />
          </a>

          {/* NEWS */}
          <div className="relative group">
            <a href="#berita" className="flex items-center gap-1.5 px-3 py-3 text-gray-200 hover:text-amber-400 transition-colors uppercase">
              <span>NEWS</span>
              <Newspaper className="w-3.5 h-3.5 text-amber-400" />
              <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform" />
            </a>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#1a2530] text-gray-200 w-44 shadow-xl py-2 border-t-2 border-amber-500 rounded-b">
              <a href="#berita" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Berita Perusahaan</a>
              <a href="#berita" className="block px-4 py-2 hover:bg-[#2b3c4d] hover:text-amber-400 text-xs">Agenda & Event</a>
            </div>
          </div>

        </div>

        {/* Right Search Input */}
        <div className="hidden sm:block">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              type="text"
              placeholder="Search ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#1b2733] text-gray-200 text-xs px-3 py-1.5 pr-8 rounded border border-[#334657] focus:outline-none focus:border-amber-500 w-44 md:w-52 transition-all placeholder:text-gray-400"
            />
            <button type="submit" className="absolute right-2 text-gray-400 hover:text-amber-400">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Mobile menu hamburger toggle */}
        <div className="lg:hidden flex items-center justify-between w-full">
          <span className="font-bold text-xs uppercase text-amber-400">MENU UTAMA</span>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1a2530] border-t border-[#334657] px-4 py-4 space-y-2 text-sm">
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-amber-400 font-semibold">HOME</a>
          <a href="#tentang" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">PERUSAHAAN</a>
          <a href="#proyek" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">PROYEK</a>
          <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">PELAYANAN</a>
          <a href="#karir" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">KARIR</a>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenRegister(); }} 
            className="block text-left w-full py-1.5 text-amber-400 font-semibold"
          >
            PELATIHAN & SERTIFIKAT BNSP
          </button>
          <a href="#guesthouse" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">GUEST HOUSE</a>
          <a href="#berita" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-gray-200">NEWS</a>
          
          <form onSubmit={handleSearch} className="relative pt-2">
            <input
              type="text"
              placeholder="Cari artikel, proyek..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#243342] text-xs px-3 py-2 rounded border border-gray-600 focus:outline-none"
            />
          </form>
        </div>
      )}
    </nav>
  );
};