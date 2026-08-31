"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { 
  Home, 
  Building2, 
  FolderKanban, 
  Wrench, 
  Briefcase, 
  Newspaper, 
  ChevronRight, 
  Mail, 
  MapPin, 
  Clock, 
  Award,
  ShieldCheck,
  UserCheck
} from "lucide-react";
import { HskLogo } from "./HskLogo";
import { Button } from "@/components/ui/button";

interface HskSidebarProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenRegister: () => void;
}

export const HskSidebar: React.FC<HskSidebarProps> = ({
  open,
  onOpenChange,
  onOpenRegister,
}) => {
  const [activeSection, setActiveSection] = useState("home");

  const menuItems = [
    {
      id: "home",
      label: "HOME",
      href: "/",
      icon: Home,
      desc: "Halaman Utama & Banner Sambutan",
      isInternalLink: true,
    },
    {
      id: "perusahaan",
      label: "PERUSAHAAN",
      href: "/#tentang",
      icon: Building2,
      desc: "Profil, Visi Misi & Legalitas Perusahaan",
      isInternalLink: false,
    },
    {
      id: "proyek",
      label: "PROYEK",
      href: "/#proyek",
      icon: FolderKanban,
      desc: "Portofolio Pembangunan & Pengadaan",
      isInternalLink: false,
    },
    {
      id: "pelayanan",
      label: "PELAYANAN",
      href: "/#layanan",
      icon: Wrench,
      desc: "Kontraktor, Leveransier & Sertifikasi BNSP",
      isInternalLink: false,
    },
    {
      id: "karir",
      label: "KARIR",
      href: "/#karir",
      icon: Briefcase,
      desc: "Lowongan Kerja & Peluang Magang",
      isInternalLink: false,
    },
    {
      id: "news",
      label: "NEWS",
      href: "/#berita",
      icon: Newspaper,
      desc: "Informasi Berita & Update Proyek",
      isInternalLink: false,
    },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="bg-[#0f172a] text-slate-200 border-r border-slate-800 w-80 sm:w-96 p-0 flex flex-col justify-between">
        
        {/* Header Drawer */}
        <div>
          <SheetHeader className="p-5 border-b border-slate-800/80 bg-[#111827]">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-left text-white">
                <HskLogo size="sm" lightMode={true} />
              </SheetTitle>
            </div>
            <p className="text-[11px] text-sky-400 font-medium text-left mt-1">
              Sistem Navigasi &amp; Pusat Informasi
            </p>
          </SheetHeader>

          {/* Navigation Links */}
          <div className="py-3 px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-320px)]">
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Menu Navigasi
            </div>

            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <SheetClose asChild key={item.id}>
                  {item.isInternalLink ? (
                    <Link
                      to={item.href}
                      onClick={() => setActiveSection(item.id)}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/90 border border-transparent hover:border-sky-500/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded bg-slate-800 group-hover:bg-sky-600 text-sky-400 group-hover:text-white flex items-center justify-center transition-colors">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-xs tracking-wider uppercase group-hover:text-sky-300">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-slate-400 line-clamp-1">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setActiveSection(item.id)}
                      className="flex items-center justify-between px-3.5 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/90 border border-transparent hover:border-sky-500/30 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded bg-slate-800 group-hover:bg-sky-600 text-sky-400 group-hover:text-white flex items-center justify-center transition-colors">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-xs tracking-wider uppercase group-hover:text-sky-300">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-slate-400 line-clamp-1">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                    </a>
                  )}
                </SheetClose>
              );
            })}

            {/* Quick Portals Links */}
            <div className="pt-2 px-1 space-y-1.5 border-t border-slate-800/60 mt-2">
              <SheetClose asChild>
                <Link
                  to="/portal-publik"
                  className="flex items-center justify-between p-2 rounded-lg bg-sky-950/60 border border-sky-800 text-sky-300 hover:bg-sky-900 transition-colors text-xs font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-sky-400" />
                    Buka Portal Publik &amp; Cek SKK
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Link
                  to="/admin"
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-800/70 border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors text-xs font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    Buka Panel Admin Internal
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </SheetClose>
            </div>

            {/* Quick Action Button for BNSP in Sidebar */}
            <div className="pt-2 px-1">
              <SheetClose asChild>
                <Button 
                  onClick={onOpenRegister}
                  className="w-full bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white font-bold text-xs uppercase h-9 shadow-lg shadow-sky-600/20 gap-2 justify-center"
                >
                  <Award className="w-4 h-4" />
                  <span>Daftar Sertifikasi BNSP</span>
                </Button>
              </SheetClose>
            </div>
          </div>
        </div>

        {/* Contact Info Footer in Drawer */}
        <div className="p-4 border-t border-slate-800/80 bg-[#111827]/70 text-[11px] space-y-1.5 text-slate-400">
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-sky-400 flex-shrink-0 mt-0.5" />
            <span className="leading-snug">Lamteumen Timur, Banda Aceh (23236)</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
            <span className="text-slate-300">hanyasatukata@gmail.com</span>
          </div>
        </div>

      </SheetContent>
    </Sheet>
  );
};