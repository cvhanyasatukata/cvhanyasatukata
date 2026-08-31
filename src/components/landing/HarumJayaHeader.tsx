"use client";

import React from "react";
import { Mail, PhoneCall, Clock } from "lucide-react";
import { HskLogo } from "./HskLogo";

export const HarumJayaHeader: React.FC = () => {
  return (
    <div className="bg-white py-4 border-b border-slate-200/80">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo Brand */}
        <a href="#" className="hover:opacity-95 transition-opacity">
          <HskLogo size="lg" />
        </a>

        {/* Contact Info Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-5 lg:gap-7 text-xs">
          
          {/* Email Us */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-sky-200 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                EMAIL KAMI
              </div>
              <a 
                href="mailto:info@hanyasatukata.co.id" 
                className="text-slate-600 hover:text-sky-600 text-xs font-medium"
              >
                info@hanyasatukata.co.id
              </a>
            </div>
          </div>

          {/* Call Us */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-sky-200 bg-sky-50 flex items-center justify-center text-sky-600 shadow-sm">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                HUBUNGI KAMI
              </div>
              <a 
                href="tel:081234567890" 
                className="text-slate-600 hover:text-sky-600 text-xs font-bold"
              >
                (021) 8899-2345 / 0812-3456-7890
              </a>
            </div>
          </div>

          {/* Opening Time */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-slate-900">
                JAM KERJA
              </div>
              <span className="text-slate-600 text-xs">
                Senin - Sabtu: 08:00 - 17:00
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};