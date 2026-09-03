"use client";

import React from "react";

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
      </div>
    </div>
  );
};
