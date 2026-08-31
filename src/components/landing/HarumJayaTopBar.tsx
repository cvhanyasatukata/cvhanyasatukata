"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Linkedin, ShieldCheck, UserCheck } from "lucide-react";

export const HarumJayaTopBar: React.FC = () => {
  return (
    <div className="bg-[#0f172a] text-slate-300 text-xs border-b border-slate-800 hidden sm:block">
      <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center h-9">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0088ff] animate-pulse" />
          <span className="font-semibold text-slate-200">
            PT HANYA SATU KATA
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-sky-400 font-medium tracking-wide">
            General Contractor &amp; Leveransier Berpengalaman
          </span>
        </div>

        <div className="flex items-center divide-x divide-slate-800">
          {/* Quick Access to Public Portal & Admin */}
          <Link
            to="/portal-publik"
            className="px-3 py-1.5 text-sky-400 hover:text-white hover:bg-sky-600 transition-colors flex items-center gap-1 text-[11px] font-semibold"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>PORTAL PUBLIK</span>
          </Link>

          <Link
            to="/admin"
            className="px-3 py-1.5 text-slate-300 hover:text-sky-400 hover:bg-slate-800 transition-colors flex items-center gap-1 text-[11px] font-semibold"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PANEL ADMIN</span>
          </Link>

          <a
            href="#"
            className="px-2.5 py-1.5 text-slate-400 hover:text-sky-400 transition-colors"
            title="Facebook"
          >
            <Facebook className="w-3.5 h-3.5" />
          </a>
          <a
            href="#"
            className="px-2.5 py-1.5 text-slate-400 hover:text-sky-400 transition-colors"
            title="Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a
            href="#"
            className="px-2.5 py-1.5 text-slate-400 hover:text-sky-400 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};