"use client";

import React, { useState, useEffect } from "react";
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
  Award,
  Heart,
  Target,
  Users,
  Map,
  BookOpen,
  FileText,
  Trophy
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  const navItems = [
    { label: "HOME", href: "/", icon: Home },
    { label: "PROYEK", href: "/#proyek", icon: FolderKanban },
    { label: "PELAYANAN", href: "/#layanan", icon: Wrench },
    { label: "KARIR", href: "/#karir", icon: Briefcase },
    { label: "NEWS", href: "/#berita", icon: Newspaper },
  ];

  const dropdownItems = [
    { label: "Struktur", href: "/#tentang", icon: Users },
    { label: "Nilai", href: "/#tentang", icon: Heart },
    { label: "Visi & Misi", href: "/#tentang", icon: Target },
    { label: "Penghargaan & Sertifikat", href: "/#tentang", icon: Trophy },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".dropdown-container")) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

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

          {/* Desktop Direct Menu: Home, Perusahaan, Proyek, Pelayanan, Karir, News */}
          <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
            {navItems.map((item) => {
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

            {/* PERUSAHAAN Dropdown Menu */}
            <div className="relative dropdown-container">
              <button
                onClick={() => toggleDropdown("PERUSAHAAN")}
                className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase"
              >
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>PERUSAHAAN</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === "PERUSAHAAN" ? "rotate-180" : ""}`} />
              </button>

              {openDropdown === "PERUSAHAAN" && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 py-2">
                  {dropdownItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-slate-200 hover:bg-sky-600 hover:text-white transition-colors text-sm"
                      >
                        <Icon className="w-4 h-4 text-sky-400" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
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