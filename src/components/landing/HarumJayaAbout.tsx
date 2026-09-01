"use client";

import React from "react";
import { CheckCircle, Target, Briefcase, Heart, Building, Truck, Award, ShieldCheck, Scale, Calendar, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Company Profile Section */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image & Experience Badge */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
                  alt="Proyek CV Hanya Satu Kata"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 sm:right-6 bg-slate-900 text-white p-5 rounded-xl shadow-2xl border-2 border-sky-400 max-w-[230px]">
                <p className="text-3xl font-black font-sans text-sky-400">Terpercaya</p>
                <p className="text-xs text-slate-300 font-medium mt-0.5">Komitmen Kualitas Konstruksi & Konsistensi Operasional</p>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                PROFIL PERUSAHAAN
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug">
                CV. HANYA SATU KATA
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong>Didirikan</strong> melalui <strong>Akta No. 05</strong> pada <strong>07 Januari 2019</strong> dan diperbarui dengan <strong>Akta No. 08</strong> pada <strong>08 Juli 2026</strong>. Berfokus pada layanan pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi <strong>ketepatan komitmen</strong> dan <strong>konsistensi operasional</strong>.
              </p>
              
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-sky-600" />
                  Susunan Pengurus:
                </h4>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-sky-600 flex-shrink-0" />
                    <span><strong>Direktur:</strong> Mustafa Hamid</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-sky-600 flex-shrink-0" />
                    <span><strong>Wakil Direktur I:</strong> Mansur, S</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-sky-600 flex-shrink-0" />
                    <span><strong>Wakil Direktur II:</strong> Rieja Alfath Ramadhan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-sky-600 flex-shrink-0" />
                    <span><strong>Komanditer:</strong> Maulana Fajri</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Button 
                  onClick={onOpenRegister}
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-10 shadow-md shadow-sky-600/20"
                >
                  Daftar Sertifikasi BNSP
                </Button>
              </div>

            </div>
          </div>
        </div>

        {/* 2. Filosofi Nama & Penanggalan */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              FILOSOFI PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Makna Di Balik Nama & Penanggalan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Filosofi Nama */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl border border-sky-200 p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Filosofi Nama: "Hanya Satu Kata"
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Mengakar pada prinsip integritas <strong>"satunya kata dengan perbuatan"</strong> (konsistensi) serta <strong>komitmen mutlak</strong> (single commitment).
                </p>
                <div className="bg-white/80 rounded-lg p-4 border border-sky-100">
                  <p className="text-slate-700 text-sm italic">
                    "Sekali janji kualitas dan batas waktu kerja disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya <strong>tanpa kompromi</strong>."
                  </p>
                </div>
              </div>
            </div>

            {/* Filosofi Penanggalan */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Filosofi Penanggalan
                </h3>
                
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-lg p-4 border border-amber-100">
                    <p className="text-xs font-bold text-amber-600 mb-1">07 JANUARI 2019 — Pendirian</p>
                    <p className="text-slate-600 text-xs">
                      Kelahiran di awal tahun melambangkan <strong>tekad bulat</strong> dan <strong>fokus tunggal</strong> untuk memulai langkah usaha yang terarah.
                    </p>
                  </div>
                  
                  <div className="bg-white/80 rounded-lg p-4 border border-amber-100">
                    <p className="text-xs font-bold text-amber-600 mb-1">08 JULI 2026 — Perubahan</p>
                    <p className="text-slate-600 text-xs">
                      Berada di pertengahan dekade/tahun, melambangkan <strong>kematangan operasional</strong>, <strong>regenerasi kepemimpinan</strong>, dan <strong>ketegasan arah bisnis</strong> ke depan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Visi & Misi Section */}
        <div className="mb-16">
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
              <div className="bg-white rounded-2xl border-2 border-sky-300 shadow-lg p-6 sm:p-8 space-y-4 h-full">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Visi Kami
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Menjadi penyedia jasa konstruksi dan pengadaan yang paling <strong>kredibel</strong> dengan reputasi <strong>komitmen</strong>, <strong>ketepatan</strong>, dan <strong>keandalan eksekusi tanpa kompromi</strong>.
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
                <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menjaga konsistensi keselarasan antara <strong>janji teknis</strong>, <strong>spesifikasi kerja</strong>, dan <strong>realisasi hasil</strong> di lapangan.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menyelesaikan setiap proyek secara <strong>tepat mutu</strong>, <strong>tepat volume</strong>, dan <strong>tepat waktu</strong>.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Mengembangkan kultur kerja tim yang <strong>disiplin</strong>, <strong>responsif</strong>, dan memegang teguh <strong>etika profesi</strong>.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Nilai Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              NILAI KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Nilai-Nilai Inti Perusahaan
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
                Satunya kata dengan perbuatan — konsisten antara janji dan aksi
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Komitmen</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Mutlak dan tanpa kompromi dalam setiap kesepakatan
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Ketepatan</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Tepat mutu, tepat volume, dan tepat waktu
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Keandalan</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Eksekusi handal dengan standar profesionalisme tinggi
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