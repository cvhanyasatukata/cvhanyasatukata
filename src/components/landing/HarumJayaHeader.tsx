"use client";

import React from "react";
import { Mail, PhoneCall, Clock } from "lucide-react";

export const HarumJayaHeader: React.FC = () => {
  return (
    <div className="bg-white py-4 border-b border-gray-100">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo & Tagline */}
        <div className="flex flex-col items-center md:items-start select-none">
          <div className="flex items-center gap-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-tight text-[#1c2430]">
              PT HARUM JAYA
            </h1>
          </div>
          <p className="text-sm sm:text-base italic text-[#c8232c] font-serif font-semibold tracking-wide -mt-0.5">
            We engineer your plan to a reality
          </p>
        </div>

        {/* Contact Info Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 text-xs sm:text-sm">
          
          {/* Email Us */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-amber-500/40 bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-gray-900">EMAIL US</div>
              <a href="mailto:pt.harumjaya@yahoo.co.id" className="text-gray-600 hover:text-[#c8232c] text-xs">
                pt.harumjaya@yahoo.co.id
              </a>
            </div>
          </div>

          {/* Call Us */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-amber-500/40 bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-gray-900">CALL US</div>
              <a href="tel:06518016088" className="text-gray-600 hover:text-[#c8232c] text-xs font-semibold">
                (0651) 8016088
              </a>
            </div>
          </div>

          {/* Opening Time */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-amber-500/40 bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-[11px] uppercase tracking-wider text-gray-900">OPENING TIME</div>
              <span className="text-gray-600 text-xs">
                Mon - Sat 8:00 - 18:00
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};