"use client";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Home,
  Users,
  FolderKanban,
  Truck,
  GraduationCap,
  Newspaper,
  FileText,
  X,
  Award,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

interface SidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenRegister: () => void;
}

export const HskSidebar: React.FC<SidebarProps> = ({
  open,
  onOpenChange,
  onOpenRegister,
}) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
      { path: "/", label: "HOME", icon: Home, color: "text-sky-400" },
      { path: "/perusahaan", label: "PERUSAHAAN", icon: Users, color: "text-sky-400" },
      { path: "/proyek", label: "PROYEK", icon: FolderKanban, color: "text-sky-400" },
      { path: "/pelayanan", label: "LEVERANSIER & JASA", icon: Truck, color: "text-sky-400" },
      { path: "/karir", label: "KARIR", icon: GraduationCap, color: "text-sky-400" },
      { path: "/news", label: "NEWS", icon: Newspaper, color: "text-sky-400" },
          { path: "/bare-pajak", label: "PAJAK", icon: FileText, color: "text-sky-400" },
          { path: "/kontak", label: "KONTAK", icon: Mail, color: "text-sky-400" },
        ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="left" 
        className="w-[320px] sm:w-[380px] p-0 bg-[#0f172a] text-slate-200 border-r border-slate-800 flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="p-5 border-b border-slate-800 flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="text-slate-200 flex items-center gap-2 text-base">
            <div className="w-8 h-8 rounded-md bg-sky-600 flex items-center justify-center">
              <Award className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-black tracking-tight text-white block text-sm">CV HANYA SATU KATA</span>
              <span className="text-[9px] text-sky-400 font-bold tracking-widest block">CONTRACTOR & LEVERANSIER</span>
            </div>
          </SheetTitle>
          <button 
            onClick={() => onOpenChange(false)}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </SheetHeader>

        {/* Main Menu */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-3 px-2">Site Bar</p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => onOpenChange(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold transition-all ${
                    isActive(item.path)
                      ? "bg-sky-600 text-white shadow-md"
                      : "text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive(item.path) ? "text-white" : item.color}`} />
                  <span className="tracking-wider">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mt-6 mb-3 px-2">Sertifikasi</p>
          <button
            onClick={() => {
              onOpenChange(false);
              onOpenRegister();
            }}
            className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-sky-400 transition-all"
          >
            <GraduationCap className="w-4 h-4 text-sky-400" />
            <span className="tracking-wider">DAFTAR SKK BNSP</span>
          </button>
        </div>

        {/* Footer Contact Info */}
        <div className="border-t border-slate-800 p-5 space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Kontak Cepat</p>
          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-sky-400 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>hanyasatukata@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>Kode Pos: 23320</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
