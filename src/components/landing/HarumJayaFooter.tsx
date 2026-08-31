"use client";

import React from "react";
import { Mail, Phone, MapPin, Globe, ChevronRight } from "lucide-react";

export const HarumJayaFooter: React.FC = () => {
  return (
    <footer className="bg-[#1a2530] text-gray-300 border-t-4 border-amber-500 text-xs">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <h3 className="text-xl font-serif font-black text-white tracking-tight">
              PT HARUM JAYA
            </h3>
            <p className="text-xs italic text-red-400 font-serif font-semibold">
              We engineer your plan to a reality
            </p>
            <p className="text-gray-400 text-xs leading-relaxed pt-1">
              Perusahaan jasa konstruksi, perancangan arsitektur, pengawasan sipil, serta tempat uji kompetensi kerja terlisensi resmi BNSP di Indonesia.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-gray-700 pb-2">
              Menu Cepat
            </h4>
            <ul className="space-y-1.5 text-gray-300">
              <li><a href="#tentang" className="hover:text-amber-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-amber-500" /> Profil Perusahaan</a></li>
              <li><a href="#proyek" className="hover:text-amber-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-amber-500" /> Galeri Proyek</a></li>
              <li><a href="#layanan" className="hover:text-amber-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-amber-500" /> Sertifikasi BNSP</a></li>
              <li><a href="#guesthouse" className="hover:text-amber-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-amber-500" /> Harum Jaya Guest House</a></li>
              <li><a href="#karir" className="hover:text-amber-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-amber-500" /> Karir & Lowongan</a></li>
            </ul>
          </div>

          {/* Training / BNSP */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-gray-700 pb-2">
              Layanan Sertifikasi
            </h4>
            <ul className="space-y-1.5 text-gray-300">
              <li><span className="text-gray-400">• Sertifikat Kompetensi Kerja (SKK)</span></li>
              <li><span className="text-gray-400">• Pelaksana Bangunan Gedung</span></li>
              <li><span className="text-gray-400">• Petugas Keselamatan K3 Konstruksi</span></li>
              <li><span className="text-gray-400">• Drafter Arsitektur & BIM 3D</span></li>
              <li><span className="text-gray-400">• Pengawas Lapangan Struktur Sipil</span></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-gray-700 pb-2">
              Kantor Pusat
            </h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span>Banda Aceh, Aceh - Indonesia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>(0651) 8016088</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>pt.harumjaya@yahoo.co.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>www.harumjaya.co.id</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-gray-500 text-[11px] flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} PT HARUM JAYA Construction & Architecture Company. All Rights Reserved.</p>
          <p className="text-gray-400">Lisensi Lembaga Sertifikasi Profesi Resmi BNSP</p>
        </div>
      </div>
    </footer>
  );
};