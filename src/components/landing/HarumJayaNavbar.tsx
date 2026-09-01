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
  ChevronDown,
  Network,
  Heart,
  Target,
  Award
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const perusahaanDropdownItems = [
    { label: "Struktur", href: "/#struktur", icon: Network },
    { label: "Nilai", href: "/#nilai", icon: Heart },
    { label: "Visi & Misi", href: "/#visi-misi", icon: Target },
    { label: "Penghargaan & Sertifikat", href: "/#penghargaan", icon: Award },
  ];

  const navItems = [
    { label: "HOME", href: "/", icon: Home },
    { label: "PROYEK", href: "/#proyek", icon: FolderKanban },
    { label: "PELAYANAN", href: "/#layanan", icon: Wrench },
    { label: "KARIR", href: "/#karir", icon: Briefcase },
    { label: "NEWS", href: "/#berita", icon: Newspaper },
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

          {/* Desktop Direct Menu: Home, Perusahaan, Proyek, Pelayanan, Karir, News */}
          <div className="hidden lg:flex items-center space-x-1 text-[13px] font-semibold tracking-wide">
            
            {/* Home Link */}
            <a
              href="/"
              className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase"
            >
              <Home className="w-3.5 h-3.5 text-sky-400" />
              <span>HOME</span>
            </a>

            {/* Perusahaan Dropdown */}
            <div 
              ref={dropdownRef}
              className="relative"
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1.5 px-3 py-3 transition-colors uppercase ${
                  dropdownOpen ? "text-sky-400" : "text-slate-200 hover:text-sky-400"
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>PERUSAHAAN</span>
                <ChevronDown 
                  className={`w-3.5 h-3.5 text-sky-400 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`} 
                />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div 
                  className="absolute left-0 top-full mt-1 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl shadow-black/50 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2"
                  role="menu"
                >
                  <div className="py-2">
                    {perusahaanDropdownItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-slate-200 hover:bg-sky-600 hover:text-white transition-colors text-sm font-medium"
                          role="menuitem"
                        >
                          <Icon className="w-4 h-4 text-sky-400 group-hover:text-white" />
                          <span>{item.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Other Nav Items */}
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