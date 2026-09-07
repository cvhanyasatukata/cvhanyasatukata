"use client";

import React from "react";
import { Mail, MapPin, Clock } from "lucide-react";
import { HskLogo } from "./HskLogo";
import { useHeaderContent } from "@/hooks/useHomeContent";

export const HarumJayaHeader: React.FC = () => {
  const header = useHeaderContent();

  return (
    <div className="bg-white py-4 border-b border-slate-200/80">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <a href="#" className="hover:opacity-95 transition-opacity">
          <HskLogo size="lg" />
        </a>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-5 lg:gap-7 text-xs">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-sky-200 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                EMAIL KAMI
              </div>
              <a 
                href={`mailto:${header.email}`} 
                className="text-slate-600 hover:text-sky-600 text-xs font-medium"
              >
                {header.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-sky-200 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                KODE POS
              </div>
              <span className="text-slate-700 text-xs font-bold tracking-wide">
                {header.postalCode}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                JAM KERJA
              </div>
              <span className="text-slate-600 text-xs font-medium">
                {header.workingHours}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
