"use client";

import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  FolderKanban,
  Truck,
  Newspaper,
  ChevronDown,
  Search,
  Menu,
  X,
  Network,
  Trophy,
  Lightbulb,
  Eye,
  Briefcase,
  HardHat,
  Building2,
  Cog,
  ClipboardList,
  FileText,
  UserCog,
  ShieldCheck,
  Wallet,
  ClipboardCheck,
  Hammer,
  Ruler,
  Wrench,
  ShoppingCart,
  Package,
  Car
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar?: () => void;
}

interface KarirJob {
  name: string;
  slug: string;
  icon: React.ElementType;
}

const karirJobs: KarirJob[] = [
  { name: "Manager Proyek", slug: "manager-proyek", icon: Briefcase },
  { name: "Site Manager", slug: "site-manager", icon: HardHat },
  { name: "Manajemen Konstruksi", slug: "manajemen-konstruksi", icon: Building2 },
  { name: "Site Engineer", slug: "site-engineer", icon: Cog },
  { name: "Secretary", slug: "secretary", icon: FileText },
  { name: "HR Development", slug: "hr-development", icon: UserCog },
  { name: "Quality Control", slug: "quality-control", icon: ShieldCheck },
  { name: "Auditor", slug: "auditor", icon: ClipboardCheck },
  { name: "Finance", slug: "finance", icon: Wallet },
  { name: "Administrasi", slug: "administrasi", icon: ClipboardList },
  { name: "Pelaksana Struktur", slug: "pelaksana-struktur", icon: Hammer },
  { name: "Pelaksana Arsitektur", slug: "pelaksana-arsitektur", icon: Building2 },
  { name: "Surveyor", slug: "surveyor", icon: Ruler },
  { name: "ME & Plumbing", slug: "me-plumbing", icon: Wrench },
  { name: "Procurement", slug: "procurement", icon: ShoppingCart },
  { name: "Logistik", slug: "logistik", icon: Package },
  { name: "Operator", slug: "operator", icon: Truck },
  { name: "Driver", slug: "driver", icon: Car },
];

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [perusahaanOpen, setPerusahaanOpen] = useState(false);
  const [karirOpen, setKarirOpen] = useState(false);

  // Refs for dropdown containers
  const perusahaanRef = useRef<HTMLDivElement>(null);
  const karirRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (perusahaanRef.current && !perusahaanRef.current.contains(event.target as Node)) {
        setPerusahaanOpen(false);
      }
      if (karirRef.current && !karirRef.current.contains(event.target as Node)) {
        setKarirOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  const handleDropdownNav = (hash: string, view?: string) => {
    setPerusahaanOpen(false);
    setMobileMenuOpen(false);
    const query = view ? `?view=${view}` : "";
    window.location.href = `/perusahaan${query}${hash}`;
  };

  const handleKarirNav = (slug: string) => {
    setKarirOpen(false);
    setMobileMenuOpen(false);
    window.location.href = `/karir#${slug}`;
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

          {/* PERUSAHAAN - Click to open */}
          <div className="relative" ref={perusahaanRef}>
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
              <button onClick={() => handleDropdownNav('#profil', 'profil')} className="flex items-center gap-3 w-full text-left px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Users className="w-4 h-4 text-sky-400" />
                <span>Profil Perusahaan</span>
              </button>
              <button onClick={() => handleDropdownNav('#visi-misi', 'visi-misi')} className="flex items-center gap-3 w-full text-left px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Eye className="w-4 h-4 text-sky-400" />
                <span>Visi & Misi</span>
              </button>
              <button onClick={() => handleDropdownNav('#nilai-inti', 'nilai-inti')} className="flex items-center gap-3 w-full text-left px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Trophy className="w-4 h-4 text-sky-400" />
                <span>Nilai Inti Perusahaan</span>
              </button>
              <button onClick={() => handleDropdownNav('#struktur', 'struktur')} className="flex items-center gap-3 w-full text-left px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Network className="w-4 h-4 text-sky-400" />
                <span>Struktur Organisasi</span>
              </button>
              <button onClick={() => handleDropdownNav('#strategi', 'strategi')} className="flex items-center gap-3 w-full text-left px-4 py-2.5 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs">
                <Lightbulb className="w-4 h-4 text-sky-400" />
                <span>Strategi Bisnis</span>
              </button>
            </div>
          </div>

          {/* PROYEK */}
          <Link to="/proyek" className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${isActive("/proyek") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"}`}>
            <span>PROYEK</span>
            <FolderKanban className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* PELAYANAN */}
          <Link to="/pelayanan" className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${isActive("/pelayanan") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"}`}>
            <span>PELAYANAN</span>
            <Truck className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* KARIR - Click to open */}
          <div className="relative" ref={karirRef}>
            <button
              onClick={() => setKarirOpen(!karirOpen)}
              className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                isActive("/karir") || karirOpen ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
              }`}
            >
              <span>KARIR</span>
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${karirOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute right-0 top-full bg-[#0f172a] text-slate-200 w-72 shadow-2xl py-3 border-t-2 border-sky-500 rounded-b-lg transition-all duration-200 z-50 ${
                karirOpen
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-2 invisible pointer-events-none"
              }`}
            >
              <div className="px-4 py-2 mb-2 border-b border-slate-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400">18 Posisi Lowongan</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Klik posisi untuk melihat detail</p>
              </div>
              <div className="space-y-0.5 px-2 max-h-[320px] overflow-y-auto">
                {karirJobs.map((job) => {
                  const Icon = job.icon;
                  return (
                    <button
                      key={job.slug}
                      onClick={() => handleKarirNav(job.slug)}
                      className="flex items-center gap-2.5 w-full text-left px-3 py-2 hover:bg-slate-800 hover:text-sky-400 transition-colors text-xs rounded"
                    >
                      <Icon className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                      <span className="truncate">{job.name}</span>
                    </button>
                  );
                })}
              </div>
              <div className="px-4 pt-2 mt-1 border-t border-slate-800">
                <Link to="/karir" onClick={() => setKarirOpen(false)} className="text-[11px] text-sky-400 hover:underline font-bold uppercase tracking-wider flex items-center gap-1">
                  Lihat Semua Posisi →
                </Link>
              </div>
            </div>
          </div>

          {/* NEWS */}
          <div className="relative group">
            <Link to="/news" className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase">
              <span>NEWS</span>
              <Newspaper className="w-3.5 h-3.5 text-sky-400" />
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform" />
            </Link>
            <div className="absolute left-0 top-full hidden group-hover:block bg-[#0f172a] text-slate-200 w-44 shadow-2xl py-2 border-t-2 border-sky-500 rounded-b">
              <Link to="/news" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Berita &amp; Update</Link>
              <Link to="/news" className="block px-4 py-2 hover:bg-slate-800 hover:text-sky-400 text-xs">Agenda &amp; Event</Link>
            </div>
          </div>

        </div>

        {/* Right Search Input */}
        <div className="flex items-center gap-1 ml-auto">
          <form
            onSubmit={handleSearch}
            className="relative flex items-center"
          >
            <input
              type="text"
              placeholder="Cari layanan, material..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 text-slate-200 text-xs px-3 py-1.5 pr-8 rounded border border-slate-700 focus:outline-none focus:border-sky-500 w-40 md:w-48 lg:w-56 transition-all placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-400"
              aria-label="Cari"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Mobile menu hamburger toggle */}
        <div className="lg:hidden flex items-center justify-between w-full">
          <span className="font-bold text-xs uppercase text-sky-400">MENU UTAMA</span>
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
        <div className="lg:hidden bg-[#0f172a] border-t border-slate-800 px-4 py-4 space-y-2 text-sm max-h-[80vh] overflow-y-auto">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sky-400 font-semibold">HOME</Link>

          <div className="py-1.5">
            <button
              onClick={() => setPerusahaanOpen(!perusahaanOpen)}
              className="flex items-center justify-between w-full text-slate-200 font-semibold"
            >
              <span>PERUSAHAAN</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${perusahaanOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`pl-4 mt-2 space-y-1 border-l-2 border-sky-500 ${perusahaanOpen ? "block" : "hidden"}`}>
              <button onClick={() => { handleDropdownNav('#profil', 'profil'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400">Profil Perusahaan</button>
              <button onClick={() => { handleDropdownNav('#visi-misi', 'visi-misi'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400">Visi &amp; Misi</button>
              <button onClick={() => { handleDropdownNav('#nilai-inti', 'nilai-inti'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400">Nilai Inti Perusahaan</button>
              <button onClick={() => { handleDropdownNav('#struktur', 'struktur'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400">Struktur Organisasi</button>
              <button onClick={() => { handleDropdownNav('#strategi', 'strategi'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400">Strategi Bisnis</button>
            </div>
          </div>

          <Link to="/proyek" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PROYEK</Link>
          <Link to="/pelayanan" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PELAYANAN</Link>

          <div className="py-1.5">
            <button
              onClick={() => setKarirOpen(!karirOpen)}
              className="flex items-center justify-between w-full text-slate-200 font-semibold"
            >
              <span>KARIR</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${karirOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`pl-4 mt-2 space-y-1 border-l-2 border-sky-500 ${karirOpen ? "block" : "hidden"}`}>
              {karirJobs.map((job) => (
                <button
                  key={job.slug}
                  onClick={() => { handleKarirNav(job.slug); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-1 text-xs text-slate-300 hover:text-sky-400"
                >
                  {job.name}
                </button>
              ))}
            </div>
          </div>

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
