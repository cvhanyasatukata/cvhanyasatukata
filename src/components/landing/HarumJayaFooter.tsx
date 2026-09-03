"use client";

import React from "react";
import { Mail, MapPin, Globe, ChevronRight, Clock } from "lucide-react";
import { HskLogo } from "./HskLogo";

export const HarumJayaFooter: React.FC = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t-4 border-sky-500 text-xs">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <HskLogo size="md" lightMode={true} />
            <p className="text-slate-400 text-xs leading-relaxed pt-1">
              Perusahaan General Contractor &amp; Leveransier Suplai Material dan Alat Berat terpercaya di Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Menu Utama
            </h4>
            <ul className="space-y-1.5 text-slate-300">
              <li><a href="/perusahaan?view=profil" className="hover:text-sky-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-sky-500" /> Profil Perusahaan</a></li>
              <li><a href="#proyek" className="hover:text-sky-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-sky-500" /> Portofolio Kontraktor</a></li>
              <li><a href="#layanan" className="hover:text-sky-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-sky-500" /> Pasokan Leveransier</a></li>
              <li><a href="/pelayanan" className="hover:text-sky-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-sky-500" /> Layanan &amp; Pelayanan</a></li>
              <li><a href="#tentang" className="hover:text-sky-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-sky-500" /> Legalitas &amp; Izin Usaha</a></li>
            </ul>
          </div>

          {/* Training / BNSP */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Layanan Utama
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>• General Contractor Bangunan Gedung</li>
                            <li>• Leveransier Material Agregat &amp; Baja</li>
                            <li>• Pengadaan &amp; Rental Alat Berat</li>
                            <li>• Konsultan K3 &amp; Pengawas Proyek</li>
                            <li>• Arsitektur &amp; Desain Bangunan</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Kantor Operasional
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Jl. Kampus UNIDA No. 16, Gam. Lamteumen Timur, Kec. Jaya, Kota Banda Aceh, Kode Pos 23236
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href="mailto:hanyasatukata@gmail.com" className="hover:text-sky-400 transition-colors">
                  hanyasatukata@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>Senin - Sabtu: 08.00 - 17.30</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>www.hanyasatukata.co.id</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px] flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} PT HANYA SATU KATA (Contractor &amp; Leveransier). All Rights Reserved.</p>
          <p className="text-sky-400 font-medium">Banda Aceh, Aceh - Kode Pos 23236</p>
        </div>
      </div>
    </footer>
  );
};