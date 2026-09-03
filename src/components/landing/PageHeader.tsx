"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home, Building2 } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, breadcrumb }) => {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-28 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=80')`
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/80 to-slate-900" />

      {/* Decorative Geometric Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 border border-sky-500/20 rotate-12" />
        <div className="absolute top-32 right-32 w-24 h-24 border border-sky-400/30 rotate-45" />
        <div className="absolute top-1/4 right-1/4 w-16 h-16 border border-blue-400/20 -rotate-12" />
      </div>

      {/* Bottom Diagonal Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-600 via-blue-500 to-sky-400" />

      {/* Left Accent Line */}
      <div className="absolute left-0 top-1/4 w-1 h-32 bg-gradient-to-b from-sky-600 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-7xl px-4">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-slate-400 hover:text-sky-400 transition-colors text-xs font-medium"
            >
              <Home className="w-4 h-4" />
              <span>HOME</span>
            </Link>
            <ChevronRight className="w-4 h-4 text-slate-500" />
            <span className="text-sky-400 font-bold uppercase tracking-wider text-xs">
              {breadcrumb}
            </span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-600 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="h-0.5 w-12 bg-sky-500/50" />
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black text-white uppercase tracking-tight leading-tight mb-4">
            {title}
          </h1>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-1 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full" />
            <div className="w-8 h-1 bg-sky-400/50 rounded-full" />
            <div className="w-4 h-1 bg-sky-400/30 rounded-full" />
          </div>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {subtitle}
          </p>

          {/* Stats Bar */}
          <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-slate-700/50">
            {[
              { value: "2019", label: "Tahun Berdiri" },
              { value: "50+", label: "Proyek Selesai" },
              { value: "100%", label: "Komitmen Mutu" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-400">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-50" style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }} />
    </section>
  );
};
