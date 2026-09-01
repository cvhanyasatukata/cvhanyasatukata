"use client";

import React from "react";
import { CheckCircle, Award, ShieldCheck, Truck, Target, Heart, Globe, Users, Building, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Company Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Image & Experience Badge */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
                alt="Proyek PT Hanya Satu Kata"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-slate-900 text-white p-5 rounded-xl shadow-2xl border-2 border-sky-400 max-w-[230px]">
              <p className="text-3xl font-black font-sans text-sky-400">Terpercaya</p>
              <p className="text-xs text-slate-300 font-medium mt-0.5">Komitmen Kualitas Konstruksi, Pasokan Leveransier & Uji Sertifikasi</p>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              PROFIL PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug">
              PT HANYA SATU KATA: Solusi Terintegrasi Contractor & Leveransier
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              <strong>PT HANYA SATU KATA</strong> beroperasi sebagai kontraktor umum (*general contractor*) dan leveransier terkemuka yang menyediakan jasa konstruksi terpadu, penyediaan pasokan material proyek secara tepat waktu, serta pusat sertifikasi tenaga kerja berlisensi resmi BNSP.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {["Penyedia Jasa Konstruksi & Leveransier", "Lisensi Uji Kompetensi BNSP Resmi", "Suplai Material & Alat Berat Terlengkap", "Standar Mutu & Keselamatan K3 Ketat", "Tim Ahli & Tenaga Kerja Terlatih", "Jaminan Ketepatan Waktu & Anggaran"].map((point, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Button 
                onClick={onOpenRegister}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-10 shadow-md shadow-sky-600/20"
              >
                Daftar Sertifikasi BNSP
              </Button>
              <a href="#layanan">
                <Button 
                  variant="outline"
                  className="border-slate-300 text-slate-800 hover:bg-slate-100 font-bold text-xs uppercase px-6 h-10"
                >
                  Katalog Leveransier
                </Button>
              </a>
            </div>

          </div>
        </div>

        {/* 2. Visi, Misi & Nilai Section */}
        <div className="mt-20 pt-10 border-t border-slate-200">
          <div className="text-center mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              VISI, MISI & NILAI KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Dapatkan Solusi Terbaik untuk Kebutuhan Proyek Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Visi Section */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Visi Kami
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Menjadi pusat layanan konstruksi, pasokan material, dan sertifikasi kompetensi terpadu terdepan di Indonesia, dikenal atas standar mutu, keamanan, dan inovasi yang berkelanjutan.
                </p>
              </div>
            </div>

            {/* Misi Section */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Misi Kami
                </h3>
                <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menyediakan jasa konstruksi terpadu dengan standar mutu tinggi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menjamin pasokan material dan alat berat tepat waktu dan berkualitas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Meluncurkan program sertifikasi kompetensi berlisensi BNSP</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menjaga keselamatan kerja dengan standar K3 yang ketat</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Nilai Section */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Nilai Kami
                </h3>
                <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Integritas:</strong> Tetap tulus dan transparan dalam setiap proses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Komitmen:</strong> Berkomitmen pada kualitas dan kepuasan pelanggan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Inovasi:</strong> Selalu mencari solusi terbaik melalui inovasi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Kepatuhan:</strong> Patuh pada standar dan regulasi yang berlaku</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* 3. Struktur Bisnis Section */}
        <div className="mt-20 pt-10 border-t border-slate-200">
          <div className="text-center mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              STRUKTUR BISNIS
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Organisasi yang Terdepan untuk Solusi Terpadu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Division 1 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-3">
                <Building className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Konstruksi & Proyek</h4>
              <p className="text-xs text-slate-500">
                Pengelolaan proyek konstruksi dari perencanaan hingga penyelesaian dengan standar mutu tinggi
              </p>
            </div>

            {/* Division 2 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <Truck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Leveransier Material</h4>
              <p className="text-xs text-slate-500">
                Penyediaan batuan, semen, besi baja, dan alat berat dengan ketersediaan terjamin
              </p>
            </div>

            {/* Division 3 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Sertifikasi BNSP</h4>
              <p className="text-xs text-slate-500">
                Pengelolaan uji kompetensi dan penerbitan sertifikat resmi BNSP
              </p>
            </div>

            {/* Division 4 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">K3 & Keamanan</h4>
              <p className="text-xs text-slate-500">
                Pengelolaan keselamatan kerja dan kebersihan proyek secara ketat
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};