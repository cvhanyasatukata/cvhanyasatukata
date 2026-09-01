"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, breadcrumb }) => {
  return (
    <section className="relative bg-slate-900 py-16 sm:py-24 overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=2000&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/60" />
      
      <div className="relative z-10 container mx-auto max-w-7xl px-4 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black text-white uppercase tracking-tight">
          {title}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3 mx-auto sm:mx-0 leading-relaxed">
          {subtitle}
        </p>
        
        <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-5 text-xs sm:text-sm text-slate-400">
          <Link to="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
            <Home className="w-3.5 h-3.5 text-sky-400" />
            <span>HOME</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-sky-400 font-semibold uppercase tracking-wider">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
};
