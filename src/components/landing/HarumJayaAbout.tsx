"use client";

import React from "react";
import { CheckCircle, Target, Briefcase, Heart, Building, Truck, Award, ShieldCheck, Scale, Calendar, FileText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Company Profile & Legalitas Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              TENTANG KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              CV. Hanya Satu Kata
            </h2>
            <p className="text-slate-500 text-sm mt-2">Kontraktor Konstruksi & Leveransier Terpercaya</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            {/* Header Badge */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-6 border-b border-slate-200">
              <div className="w-16 h-16 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900">Profil Legalitas Perusahaan</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-1">
                  Didirikan melalui <strong>Akta No. 05</strong> pada <strong>07 Januari 2019</strong> dan diperbarui dengan <strong>Akta No. 08</strong> pada <strong>08 Juli 2026</strong>. Berfokus pada layanan pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi ketepatan komitmen dan konsistensi operasional.
                </p>
              </div>
            </div>

            {/* Susunan Pengurus */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-sky-600" />
                <h4 className="text-base font-bold text-slate-900">Susunan Pengurus</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-[10px] text-sky-600 font-bold uppercase tracking-wider mb-1">Direktur</p>
                  <p className="text-sm font-bold text-slate-900">Mustafa Hamid</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-[10px] text-sky-600 font-bold uppercase tracking-wider mb-1">Wakil Direktur I</p>
                  <p className="text-sm font-bold text-slate-900">Mansur, S</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-[10px] text-sky-600 font-bold uppercase tracking-wider mb-1">Wakil Direktur II</p>
                  <p className="text-sm font-bold text-slate-900">Rieja Alfath Ramadhan</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-[10px] text-sky-600 font-bold uppercase tracking-wider mb-1">Komanditer</p>
                  <p className="text-sm font-bold text-slate-900">Maulana Fajri</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Filosofi Nama & Penanggalan Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              FILOSOFI PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Makna di Balik Nama & Penanggalan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Filosofi Nama */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl border border-sky-200 p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Filosofi Nama</h3>
                    <p className="text-xs text-sky-600 font-semibold">"Hanya Satu Kata"</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mengakar pada prinsip integritas <strong>"satunya kata dengan perbuatan"</strong> (konsistensi) serta komitmen mutlak (single commitment). Menegaskan bahwa sekali janji kualitas dan batas waktu kerja disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya <strong>tanpa kompromi</strong>.
                </p>
              </div>
            </div>

            {/* Filosofi Penanggalan */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mb-1">07 Januari 2019 — Pendirian</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Kelahiran di awal tahun melambangkan <strong>tekad bulat dan fokus tunggal</strong> untuk memulai langkah usaha yang terarah.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mb-1">08 Juli 2026 — Perubahan</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Berada tepat di pertengahan dekade/tahun, melambangkan <strong>kematangan operasional, regenerasi kepemimpinan, dan ketegasan arah bisnis</strong> ke depan.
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Visi */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white h-full flex flex-col justify-center">
                <div className="w-12 h-12 rounded-xl bg-white/20 text-white flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <p className="text-[10px] text-sky-200 font-bold uppercase tracking-widest mb-2">Visi Kami</p>
                <h3 className="text-lg font-bold leading-snug">
                  Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.
                </h3>
              </div>
            </div>

            {/* Misi */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Misi Kami</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Menjaga konsistensi keselarasan antara <strong>janji teknis, spesifikasi kerja, dan realisasi hasil</strong> di lapangan.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Menyelesaikan setiap proyek secara <strong>tepat mutu, tepat volume, dan tepat waktu</strong>.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Mengembangkan <strong>kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi</strong>.
                    </p>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Integritas</h4>
              <p className="text-xs text-slate-500">
                Satunya kata dengan perbuatan
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Komitmen</h4>
              <p className="text-xs text-slate-500">
                Tanpa kompromi dan konsisten
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Ketepatan</h4>
              <p className="text-xs text-slate-500">
                Tepat mutu, volume, dan waktu
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Profesionalisme</h4>
              <p className="text-xs text-slate-500">
                Disiplin dan etika profesi
              </p>
            </div>
          </div>
        </div>

        {/* 5. Struktur Bisnis Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              LAYANAN KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Bidang Layanan Perusahaan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Division 1 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-3">
                <Building className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Konstruksi</h4>
              <p className="text-xs text-slate-500">
                Pelaksanaan konstruksi bangunan dan infrastruktur
              </p>
            </div>

            {/* Division 2 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <Truck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Leveransier</h4>
              <p className="text-xs text-slate-500">
                Pengadaan material dan alat berat konstruksi
              </p>
            </div>

            {/* Division 3 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Sertifikasi BNSP</h4>
              <p className="text-xs text-slate-500">
                Tempat Uji Kompetensi terlisensi BNSP
              </p>
            </div>

            {/* Division 4 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">K3</h4>
              <p className="text-xs text-slate-500">
                Keselamatan dan kesehatan kerja konstruksi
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