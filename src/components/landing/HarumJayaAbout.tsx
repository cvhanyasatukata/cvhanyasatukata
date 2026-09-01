"use client";

import React from "react";
import { CheckCircle, Target, Briefcase, Heart, Building, Truck, Award, ShieldCheck, FileText, Users, Calendar, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Deskripsi Singkat & Legalitas */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              TENTANG KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              CV. HANYA SATU KATA
            </h2>
          </div>

          {/* Legalitas Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-lg font-bold text-slate-900">Deskripsi Singkat & Legalitas</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Didirikan melalui <strong>Akta No. 05</strong> pada <strong>07 Januari 2019</strong> dan diperbarui dengan <strong>Akta No. 08</strong> pada <strong>08 Juli 2026</strong>. Berfokus pada layanan pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi ketepatan komitmen dan konsistensi operasional.
                </p>
              </div>
            </div>

            {/* Susunan Pengurus */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-sky-600" />
                <h4 className="font-bold text-slate-900 text-sm">Susunan Pengurus</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-sky-600 font-semibold uppercase">Direktur</p>
                  <p className="font-bold text-slate-900 text-sm">Mustafa Hamid</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-sky-600 font-semibold uppercase">Wakil Direktur I</p>
                  <p className="font-bold text-slate-900 text-sm">Mansur, S</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-sky-600 font-semibold uppercase">Wakil Direktur II</p>
                  <p className="font-bold text-slate-900 text-sm">Rieja Alfath Ramadhan</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-sky-600 font-semibold uppercase">Komanditer</p>
                  <p className="font-bold text-slate-900 text-sm">Maulana Fajri</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Filosofi Nama & Penanggalan */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              FILOSOFI KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Makna di Balik Nama
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Filosofi Nama */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl border border-sky-200 shadow-sm p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Filosofi Nama</h3>
                </div>
                <h4 className="font-bold text-sky-700 text-base mb-3">"Hanya Satu Kata"</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Mengakar pada prinsip integritas <strong>"satunya kata dengan perbuatan"</strong> (konsistensi) serta komitmen mutlak (single commitment). Menegaskan bahwa sekali janji kualitas dan batas waktu kerja disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya <strong>tanpa kompromi</strong>.
                </p>
              </div>
            </div>

            {/* Filosofi Penanggalan */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl border border-amber-200 shadow-sm p-6 sm:p-8 h-full space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Filosofi Penanggalan</h3>
                </div>

                {/* Pendirian 2019 */}
                <div className="bg-white rounded-lg p-4 border border-amber-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">07 JANUARI 2019</span>
                    <span className="text-xs text-slate-500">Pendirian</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Kelahiran di awal tahun melambangkan <strong>tekad bulat dan fokus tunggal</strong> untuk memulai langkah usaha yang terarah.
                  </p>
                </div>

                {/* Perubahan 2026 */}
                <div className="bg-white rounded-lg p-4 border border-amber-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">08 JULI 2026</span>
                    <span className="text-xs text-slate-500">Perubahan</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Berada tepat di pertengahan dekade/tahun, melambangkan <strong>kematangan operasional</strong>, regenerasi kepemimpinan, dan ketegasan arah bisnis ke depan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Visi & Misi */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              VISI & MISI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Arah & Tujuan Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Visi */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl border border-indigo-200 shadow-sm p-6 sm:p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans mb-3">
                  Visi Kami
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi <strong>tanpa kompromi</strong>.
                </p>
              </div>
            </div>

            {/* Misi */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-indigo-200 shadow-sm p-6 sm:p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans mb-4">
                  Misi Kami
                </h3>
                <ul className="space-y-4 text-slate-600 text-sm leading-relaxed">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <span>Menjaga konsistensi keselarasan antara janji teknis, spesifikasi kerja, dan realizesi hasil di lapangan.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <span>Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <span>Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Nilai-Nilai Kami */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              NILAI KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Prinsip值 Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Integritas</h4>
              <p className="text-xs text-slate-500">Satunya kata dengan perbuatan</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Komitmen</h4>
              <p className="text-xs text-slate-500">Mutlak tanpa kompromi</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Ketepatan</h4>
              <p className="text-xs text-slate-500">Mutu, volume, dan waktu</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
              <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Keandalan</h4>
              <p className="text-xs text-slate-500">Konsistensi operasional</p>
            </div>
          </div>
        </div>

        {/* 5. Struktur Bisnis */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              LAYANAN KAMI
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              Bidang Usaha
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Konstruksi */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-3">
                <Building className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Pelaksanaan Konstruksi</h4>
              <p className="text-xs text-slate-500">
                Jasa pelaksanaan konstruksi dengan standar mutu tinggi dan tepat waktu
              </p>
            </div>

            {/* Pengadaan */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <Truck className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Pengadaan Barang/Jasa</h4>
              <p className="text-xs text-slate-500">
                Penyediaan material dan alat berat untuk kebutuhan proyek konstruksi
              </p>
            </div>

            {/* Kemitraan */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Users className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Kemitraan Teknis</h4>
              <p className="text-xs text-slate-500">
                Kolaborasi teknis dengan menjunjung tinggi profesionalisme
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
            Bergabung dengan Kami
          </Button>
        </div>

      </div>
    </section>
  );
};