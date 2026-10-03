"use client";

import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  FolderKanban,
  Truck,
  Newspaper,
  FileText,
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
  UserCog,
  ShieldCheck,
  Wallet,
  ClipboardCheck,
  Hammer,
  Ruler,
  Wrench,
  ShoppingCart,
  Package,
  Car,
  Target,
  LineChart,
  Mail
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
  const [newsOpen, setNewsOpen] = useState(false);

  // Refs for dropdown containers
  const perusahaanRef = useRef<HTMLDivElement>(null);
  const karirRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (perusahaanRef.current && !perusahaanRef.current.contains(event.target as Node)) {
        setPerusahaanOpen(false);
      }
      if (karirRef.current && !karirRef.current.contains(event.target as Node)) {
        setKarirOpen(false);
      }
      if (newsRef.current && !newsRef.current.contains(event.target as Node)) {
        setNewsOpen(false);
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

          {/* PERUSAHAAN - Dropdown */}
          <div className="relative" ref={perusahaanRef}>
            <button
              onClick={() => setPerusahaanOpen(!perusahaanOpen)}
              className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                isActive("/perusahaan") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
              }`}
            >
              <span>PERUSAHAAN</span>
              <ChevronDown className={`w-3.5 h-3.5 text-sky-400 transition-transform ${perusahaanOpen ? "rotate-180" : ""}`} />
            </button>
            {perusahaanOpen && (
              <div className="absolute left-0 top-full mt-0 w-56 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
                <button onClick={() => handleDropdownNav("#profil")} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                  <Users className="w-3.5 h-3.5" /> Profil Perusahaan
                </button>
                <button onClick={() => handleDropdownNav("#visi-misi")} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                  <Eye className="w-3.5 h-3.5" /> Visi & Misi
                </button>
                <button onClick={() => handleDropdownNav("#nilai-inti")} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                  <Trophy className="w-3.5 h-3.5" /> Nilai Inti
                </button>
                <button onClick={() => handleDropdownNav("#struktur")} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                  <Network className="w-3.5 h-3.5" /> Struktur Organisasi
                </button>
                <button onClick={() => handleDropdownNav("#strategi")} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                  <LineChart className="w-3.5 h-3.5" /> Strategi Bisnis
                </button>
              </div>
            )}
          </div>

          {/* PROYEK */}
          <Link to="/proyek" className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${isActive("/proyek") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"}`} >
            <span>PROYEK</span>
            <FolderKanban className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* PELAYANAN */}
          <Link to="/pelayanan" className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${isActive("/pelayanan") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"}`} >
            <span>PELAYANAN</span>
            <Truck className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* KARIR */}
          <Link to="/karir" className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${isActive("/karir") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"}`} >
            <span>KARIR</span>
            <Users className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          {/* NEWS - Dropdown */}
                    <div className="relative" ref={newsRef}>
                      <button
                        onClick={() => setNewsOpen(!newsOpen)}
                        className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                          isActive("/news") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
                        }`}
                      >
                        <span>NEWS</span>
                        <ChevronDown className={`w-3.5 h-3.5 text-sky-400 transition-transform ${newsOpen ? "rotate-180" : ""}`} />
                      </button>
                      {newsOpen && (
                        <div className="absolute left-0 top-full mt-0 w-56 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
                          <button onClick={() => { window.location.href = "/news?tab=corporate-social-responsibility"; setNewsOpen(false); }} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                            <Users className="w-3.5 h-3.5" /> Corporate Social Responsibility
                          </button>
                          <button onClick={() => { window.location.href = "/news?tab=kegiatan"; setNewsOpen(false); }} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                            <FileText className="w-3.5 h-3.5" /> Kegiatan
                          </button>
                          <button onClick={() => { window.location.href = "/news?tab=galeri"; setNewsOpen(false); }} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors">
                            <FolderKanban className="w-3.5 h-3.5" /> Galeri
                          </button>
                        </div>
                      )}
                    </div>
          
                    {/* PAJAK - Direct Link */}
                                        <Link
                                          to="/bare-pajak"
                                          className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                                            isActive("/bare-pajak") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
                                          }`}
                                        >
                                          <span>PAJAK</span>
                                          <FileText className="w-3.5 h-3.5 text-sky-400" />
                                        </Link>
                                        {/* KONTAK - Direct Link */}
                                        <Link
                                          to="/kontak"
                                          className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                                            isActive("/kontak") ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
                                          }`}
                                        >
                                          <span>KONTAK</span>
                                          <Mail className="w-3.5 h-3.5 text-sky-400" />
                                        </Link>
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
          
          {/* PERUSAHAAN Mobile Dropdown */}
          <div>
            <button
              onClick={() => setPerusahaanOpen(!perusahaanOpen)}
              className="flex items-center justify-between w-full py-1.5 text-slate-200"
            >
              <span>PERUSAHAAN</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${perusahaanOpen ? "rotate-180" : ""}`} />
            </button>
            {perusahaanOpen && (
              <div className="pl-4 mt-1 space-y-1 border-l border-slate-700">
                <button onClick={() => { handleDropdownNav("#profil"); setPerusahaanOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Profil Perusahaan</button>
                <button onClick={() => { handleDropdownNav("#visi-misi"); setPerusahaanOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Visi & Misi</button>
                <button onClick={() => { handleDropdownNav("#nilai-inti"); setPerusahaanOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Nilai Inti</button>
                <button onClick={() => { handleDropdownNav("#struktur"); setPerusahaanOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Struktur Organisasi</button>
                <button onClick={() => { handleDropdownNav("#strategi"); setPerusahaanOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Strategi Bisnis</button>
              </div>
            )}
          </div>
          
          <Link to="/proyek" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PROYEK</Link>
          <Link to="/pelayanan" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PELAYANAN</Link>
          <Link to="/karir" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">KARIR</Link>
          
          {/* NEWS Mobile Dropdown */}
          <div>
            <button
              onClick={() => setNewsOpen(!newsOpen)}
              className="flex items-center justify-between w-full py-1.5 text-slate-200"
            >
              <span>NEWS</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${newsOpen ? "rotate-180" : ""}`} />
            </button>
            {newsOpen && (
              <div className="pl-4 mt-1 space-y-1 border-l border-slate-700">
                <button onClick={() => { window.location.href = "/news?tab=corporate-social-responsibility"; setMobileMenuOpen(false); setNewsOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Corporate Social Responsibility</button>
                <button onClick={() => { window.location.href = "/news?tab=kegiatan"; setMobileMenuOpen(false); setNewsOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Kegiatan</button>
                <button onClick={() => { window.location.href = "/news?tab=galeri"; setMobileMenuOpen(false); setNewsOpen(false); }} className="block py-1.5 text-xs text-slate-400 hover:text-sky-400">Galeri</button>
              </div>
            )}
          </div>
                    <Link to="/bare-pajak" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">PAJAK</Link>
                    <Link to="/kontak" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-slate-200">KONTAK</Link>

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