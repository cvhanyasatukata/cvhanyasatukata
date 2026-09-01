"use client";

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Home, 
  Building2, 
  FolderKanban, 
  Wrench, 
  Briefcase, 
  Newspaper, 
  Search,
  Menu,
  PanelLeft,
  ShieldCheck,
  Globe,
  ChevronDown,
  Target,
  Heart,
  Award,
  Users
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [perusahaanOpen, setPerusahaanOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPerusahaanOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  const handleDropdownClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    e.preventDefault();
    setPerusahaanOpen(false);
    const targetId = label.toLowerCase().replace(/\s+/g, '-');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      showSuccess(`Menavigasi ke: ${label}`);
    } else {
      showSuccess(`Bagian ${label} akan segera tersedia`);
    }
  };

  const navItems = [
    { label: "HOME", href: "/", icon: Home },
    { label: "PROYEK", href: "/#proyek", icon: FolderKanban },
    { label: "PELAYANAN", href: "/#layanan", icon: Wrench },
    { label: "KARIR", href: "/#karir", icon: Briefcase },
    { label: "NEWS", href: "/#berita", icon: Newspaper },
  ];

  const perusahaanMenu = [
    { label: "Struktur", icon: Users, id: "struktur" },
    { label: "Nilai", icon: Heart, id: "nilai" },
    { label: "Visi & Misi", icon: Target, id: "visi-misi" },
    { label: "Penghargaan & Sertifikat", icon: Award, id: "penghargaan" },
  ];

  return (
    <nav className="bg-[#111827] text-white sticky top-0 z-40 shadow-lg border-b border-sky-500/20">
      <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between h-12">
        
        {/* Left Side Bar Trigger Button & Desktop Menu */}
        <div className="flex items-center gap-1">
          {/* Quick Sidebar Button */}
          <button
            onClick={onOpenSidebar}
            title="Buka Site Bar Menu"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800/90 hover:bg-sky-600 text-sky-400 hover:text-white border border-slate-700 text-xs font-bold transition-all mr-2"
          >
            <PanelLeft className="w-4 h-4" />
            <span className="hidden sm:inline uppercase">SITE BAR</span>
          </button>

          {/* Desktop Direct Menu */}
          <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
            
            {/* HOME */}
            <a
              href="/"
              className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase"
            >
              <Home className="w-3.5 h-3.5 text-sky-400" />
              <span>HOME</span>
            </a>

            {/* PERUSAHAAN dengan Dropdown */}
            <div 
              className="relative" 
              ref={dropdownRef}
              onMouseEnter={() => setPerusahaanOpen(true)}
              onMouseLeave={() => setPerusahaanOpen(false)}
            >
              <button
                onClick={() => setPerusahaanOpen(!perusahaanOpen)}
                className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                  perusahaanOpen ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>PERUSAHAAN</span>
                <ChevronDown 
                  className={`w-3 h-3 text-sky-400 transition-transform duration-200 ${
                    perusahaanOpen ? "rotate-180" : ""
                  }`} 
                />
              </button>

              {/* Dropdown Menu */}
              {perusahaanOpen && (
                <div className="absolute top-full left-0 pt-1 w-64 z-50">
                  <div className="bg-[#1f2937] border border-sky-500/30 rounded-lg shadow-2xl overflow-hidden">
                    <div className="py-2">
                      {perusahaanMenu.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={`/#${item.id}`}
                            onClick={(e) => handleDropdownClick(e, item.label)}
                            className="flex items-center gap-3 px-4 py-2.5 text-slate-200 hover:bg-sky-600 hover:text-white transition-colors text-sm"
                          >
                            <Icon className="w-4 h-4 text-sky-400 group-hover:text-white" />
                            <span className="font-medium">{item.label}</span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="bg-slate-900/50 px-4 py-2 border-t border-slate-700">
                      <p className="text-[10px] text-slate-400 text-center">
                        PT HANYA SATU KATA
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Menu lainnya */}
            {navItems.slice(1).map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase"
                >
                  <Icon className="w-3.5 h-3.5 text-sky-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Direct Link to Admin Panel Button */}
          <Link
            to="/admin"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="uppercase">Panel Admin</span>
          </Link>

          {/* Search Input */}
          <form onSubmit={handleSearch} className="relative hidden xl:flex items-center">
            <input
              type="text"
              placeholder="Cari info..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 text-slate-200 text-xs px-3 py-1.5 pr-8 rounded border border-slate-700 focus:outline-none focus:border-sky-500 w-36 transition-all placeholder:text-slate-500"
            />
            <button type="submit" className="absolute right-2 text-slate-400 hover:text-sky-400">
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Mobile hamburger to trigger Sidebar directly */}
          <button 
            onClick={onOpenSidebar}
            aria-label="Open Site Bar"
            className="lg:hidden p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-800 flex items-center gap-1.5 text-xs font-semibold"
          >
            <Menu className="w-5 h-5 text-sky-400" />
            <span>MENU</span>
          </button>
        </div>

      </div>
    </nav>
  );
};