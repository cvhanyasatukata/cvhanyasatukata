"use client";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShieldCheck, Globe, Home, ChevronRight } from "lucide-react";

export const QuickNavSwitcher: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 items-end select-none">
      {/* Floating Action Pill */}
      <div className="bg-slate-950/90 text-white p-1.5 rounded-2xl shadow-2xl border-2 border-sky-500/50 backdrop-blur-md flex items-center gap-1.5">
        
        {/* Button to Home */}
        {currentPath !== "/" && (
          <Link
            to="/"
            title="Ke Beranda Utama"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Beranda</span>
          </Link>
        )}

        {/* Button to Public Portal */}
        {currentPath !== "/portal-publik" && currentPath !== "/publik" && (
          <Link
            to="/portal-publik"
            title="Buka Portal Publik & Cek SKK"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:text-white hover:bg-sky-900/60 border border-slate-700/60 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>Portal Publik</span>
          </Link>
        )}

        {/* PROMINENT BUTTON TO ADMIN PANEL */}
        {currentPath !== "/admin" ? (
          <Link
            to="/admin"
            title="Masuk ke Halaman Panel Admin"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/30 hover:scale-105 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Buka Panel Admin</span>
            <ChevronRight className="w-3 h-3 stroke-[3]" />
          </Link>
        ) : (
          <Link
            to="/portal-publik"
            title="Buka Portal Publik"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-sky-600 hover:bg-sky-500 text-white shadow-lg transition-all"
          >
            <Globe className="w-4 h-4 text-white" />
            <span>Lihat Portal Publik</span>
            <ChevronRight className="w-3 h-3 stroke-[3]" />
          </Link>
        )}

      </div>
    </div>
  );
};