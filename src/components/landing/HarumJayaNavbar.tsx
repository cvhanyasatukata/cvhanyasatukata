"use client";

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Home, 
  Users, 
  FolderKanban, 
  Truck, 
  GraduationCap, 
  Newspaper, 
  ChevronDown, 
  Search,
  Menu,
  X,
  Network,
  Trophy,
  Lightbulb,
  Eye,
  Award
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [perusahaanOpen, setPerusahaanOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (path: string, hash: string = "") => {
    setPerusahaanOpen(false);
    setMobileMenuOpen(false);
    if (hash) {
      navigate(path + hash);
      // Scroll ke section setelah navigasi
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      navigate(path);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#111827] text-white sticky top-0 z-40 shadow-lg border-b border-sky-500/20">
      <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between h-12">
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
          
          <Link 
            to="/" 
            className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
              isActive("/") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
            }`}
          >
            <Home className="w-4 h-4 text-sky-400" />
            <span>HOME</span>
          </Link>

          {/* PERUSAHAAN - WITH ACTIVE DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => setPerusahaanOpen(true)}
            onMouseLeave={() => setPerusahaanOpen(false)}
          >
            <button 
              onClick={() => setPerusahaanOpen(!perusahaanOpen)}
              className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                isActive("/perusahaan") || perusahaanOpen ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
              }`}
            >
              <span>PERUSAHAAN</span>
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${perusahaanOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Submenu */}
            <div 
              className={`absolute left-0 top-full bg-[#0f172a] text-slate-200 w-64 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b-lg transition-all duration-200 z-50 ${
                perusahaanOpen 
                  ? "opacity-100 translate-y-0 visible" 
                  : "opacity-0 -translate-y-2 invisible pointer-events-none"
              }`}
            >
              <div className="px-3 py-2 mb-1 border-b border-slate-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Tentang Kami</p>
              </div>
              <Link to="/perusahaan#struktur" onClick={() => setPerusahaanOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Network className="w-4 h-4 text-sky-400" />
                <span>Struktur Organisasi</span>
              </Link>
              <Link to="/perusahaan#nilai" onClick={() => setPerusahaanOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Trophy className="w-4 h-4 text-sky-400" />
                <span>Nilai Inti Perusahaan</span>
              </Link>
              <Link to="/perusahaan#strategi" onClick={() => setPerusahaanOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Lightbulb className="w-4 h-4 text-sky-400" />
                <span>Strategi Bisnis</span>
              </Link>
              <Link to="/perusahaan#visi-misi" onClick={() => setPerusahaanOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Eye className="w-4 h-4 text-sky-400" />
                <span>Visi & Misi</span>
              </Link>
              <div className="border-t border-slate-800 mt-1 pt-1">
                <Link to="/perusahaan#penghargaan" onClick={() => setPerusahaanOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                  <Award className="w-4 h-4 text-sky-400" />
                  <span>Penghargaan & Sertifikat</span>
                </Link>
              </div>
            </div>
          </div>

          {/* PROYEK */}
          <Link 
            to="/proyek" 
            className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
              isActive("/proyek") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
            }`}
          >
            <span>PROYEK</span>
            <FolderKanban className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* LEVERANSIER & JASA */}
          <Link 
            to="/pelayanan" 
            className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
              isActive("/pelayanan") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
            }`}
          >
            <span>LEVERANSIER &amp; JASA</span>
            <Truck className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* SERTIFIKASI BNSP */}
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

          {/* KARIR */}
          <Link 
            to="/karir" 
            className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
              isActive("/karir") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
            }`}
          >
            <span>KARIR</span>
            <Users className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* NEWS */}
          <div className="relative group">
            <Link 
              to="/news" 
              className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                isActive("/news") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
              }`}
            >
              <span>NEWS</span>
              <Newspaper className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
            </Link>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#0f172a] text-slate-200 w-44 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b">
              <Link to="/news" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Berita &amp; Update</Link>
              <Link to="/news" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Aktivitas Lapangan</Link>
            </div>
          </div>

        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2">
          {/* Search Input */}
          <div className="hidden xl:block">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input
                type="text"
                placeholder="Cari layanan, material..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 text-slate-200 text-xs px-3 py-1.5 pr-8 rounded border border-slate-700 focus:outline-none focus:border-sky-500 w-44 transition-all placeholder:text-slate-500"
              />
              <button type="submit" className="absolute right-2 text-slate-400 hover:text-sky-400">
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Site Bar Button - Opens Sidebar Drawer */}
          <button
            onClick={onOpenSidebar}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
          >
            <Menu className="w-4 h-4" />
            <span>Site Bar</span>
          </button>

          {/* Mobile menu hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f172a] border-t border-slate-800 px-4 py-4 space-y-2 text-sm">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sky-400 font-semibold">HOME</Link>
          
          {/* Mobile PERUSAHAAN Accordion */}
          <div className="py-1.5">
            <button 
              onClick={() => setPerusahaanOpen(!perusahaanOpen)}
              className="flex items-center justify-between w-full text-slate-200 font-semibold"
            >
              <span>PERUSAHAAN</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${perusahaanOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`pl-4 mt-2 space-y-1 border-l-2 border-sky-500 ${perusahaanOpen ? "block" : "hidden"}`}>
              <Link to="/perusahaan" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Profil Lengkap</Link>
              <Link to="/perusahaan#struktur" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Struktur Organisasi</Link>
              <Link to="/perusahaan#nilai" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Nilai Inti</Link>
              <Link to="/perusahaan#strategi" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Strategi Bisnis</Link>
              <Link to="/perusahaan#visi-misi" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Visi & Misi</Link>
              <Link to="/perusahaan#penghargaan" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-xs text-slate-300 hover:text-sky-400">Penghargaan & Sertifikat</Link>
            </div>
          </div>

          <Link to="/proyek" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PROYEK</Link>
          <Link to="/pelayanan" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">LEVERANSIER &amp; JASA</Link>
          <Link to="/karir" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">KARIR</Link>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenRegister(); }} 
            className="block text-left w-full py-1.5 text-sky-400 font-semibold"
          >
            SERTIFIKASI BNSP
          </button>
          <Link to="/news" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">NEWS</Link>
          
          <form onSubmit={handleSearch} className="relative pt-2 border-t border-slate-800 mt-2">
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
