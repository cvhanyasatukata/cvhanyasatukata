"use client";

import React, { useState } from "react";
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
  ChevronDown
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenSidebar: () => void;
}

export const HarumJayaNavbar: React.FC<NavbarProps> = ({ onOpenRegister, onOpenSidebar }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isPerusahaanDropdownOpen, setIsPerusahaanDropdownOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    showSuccess(`Mencari informasi: "${searchTerm}"`);
    setSearchTerm("");
  };

  const navItems = [
    { label: "HOME", href: "/", icon: Home },
    { label: "PERUSAHAAN", href: "/#tentang", icon: Building2, hasDropdown: true },
    { label: "PROYEK", href: "/#proyek", icon: FolderKanban },
    { label: "PELAYANAN", href: "/#layanan", icon: Wrench },
    { label: "KARIR", href: "/#karir", icon: Briefcase },
    { label: "NEWS", href: "/#berita", icon: Newspaper },
  ];

  const perusahaanDropdownItems = [
    { label: "Struktur", href: "/#tentang" },
    { label: "Nilai", href: "/#tentang" },
    { label: "Visi & Misi", href: "/#tentang" },
    { label: "Penghargaan & Sertifikat", href: "/#tentang" },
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
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="relative group">
                  {item.hasDropdown ? (
                    <div className="relative">
                      <button
                        onClick={() => setIsPerusahaanDropdownOpen(!isPerusahaanDropdownOpen)}
                        className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase flex items-center"
                      >
                        <Icon className="w-3.5 h-3.5 text-sky-400" />
                        <span>{item.label}</span>
                        <ChevronDown className="w-3 h-3 ml-1" />
                      </button>
                      
                      {/* Dropdown Menu */}
                      <div className={`absolute top-full left-0 mt-1 w-48 bg-[#111827] border border-sky-500/20 rounded-lg shadow-xl z-50 transition-all duration-200 ${isPerusahaanDropdownOpen ? 'opacity-100 visible transform translate-y-0' : 'opacity-0 invisible transform -translate-y-2'}`}
                      onMouseEnter={() => setIsPerusahaanDropdownOpen(true)}
                      onMouseLeave={() => setIsPerusahaanDropdownOpen(false)}>
                        {perusahaanDropdownItems.map((dropdownItem, index) => (
                          <a
                            key={dropdownItem.label}
                            href={dropdownItem.href}
                            className="block px-4 py-3 text-sm text-slate-200 hover:bg-sky-600 hover:text-white transition-colors border-b border-sky-500/10 last:border-b-0"
                            onClick={() => setIsPerusahaanDropdownOpen(false)}
                          >
                            {dropdownItem.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="flex items-center gap-1.5 px-3 py-3 text-slate-200 hover:text-sky-400 transition-colors uppercase"
                    >
                      <Icon className="w-3.5 h-3.5 text-sky-400" />
                      <span>{item.label}</span>
                    </a>
                  )}
                </div>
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