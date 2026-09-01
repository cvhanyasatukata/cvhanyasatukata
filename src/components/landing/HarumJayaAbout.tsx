"use client";

import React from "react";
import { CheckCircle, Target, Briefcase, Heart, Building, Truck, Award, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Visi & Misi Section */}
                <div id="visi-misi" className="mb-16">
                  <div className="text-center mb-10">
                    <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                      VISI & MISI
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
                      Visi & Misi Perusahaan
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
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Misi Kami
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-600 text-sm leading-relaxed">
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
          </div>
        </div>

        {/* 2. Nilai Section */}
                <div id="nilai-kami" className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              NILAI KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Nilai-Nilai Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Integritas</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Tetap tulus dan transparan dalam setiap proses bisnis kami
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Komitmen</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Berkomitmen pada kualitas dan kepuasan pelanggan sekaligus
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Inovasi</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Selalu mencari solusi terbaik melalui inovasi teknologi dan proses
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Kepatuhan</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Patuh pada standar dan regulasi yang berlaku secara ketat
              </p>
            </div>
          </div>
        </div>

        {/* 3. Struktur Bisnis Section */}
                <div id="struktur-bisnis" className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              STRUKTUR BISNIS
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Struktur Organisasi Perusahaan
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
                Pengelolaan proyek konstruksi dari perencanaan hingga penyelesaian
              </p>
            </div>

            {/* Division 2 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <Truck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Leveransier Material</h4>
              <p className="text-xs text-slate-500">
                Penyediaan batuan, semen, besi baja, dan alat berat
              </p>
            </div>

            {/* Division 3 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Sertifikasi BNSP</h4>
              <p className="text-xs text-slate-500">
                Pengelolaan uji kompetensi dan sertifikat resmi BNSP
              </p>
            </div>

            {/* Division 4 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">K3 & Keamanan</h4>
              <p className="text-xs text-slate-500">
                Pengelolaan keselamatan kerja secara ketat
              </p>
            </div>

          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-8">
          <Button 
            onClick={onOpenRegister}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-8 h-10 shadow-md shadow-sky-600/20"
          >
            Daftar Sertifikasi BNSP Sekarang
          </Button>
        </div>

      </div>
    </section>
  );
};