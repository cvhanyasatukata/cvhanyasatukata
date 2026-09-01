"use client";

import React from "react";
import { CheckCircle, Target, Briefcase, Heart, Building, Truck, Award, ShieldCheck, FileText, Users, Calendar, BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutProps {
  onOpenRegister: () => void;
}

export const HarumJayaAbout: React.FC<AboutProps> = ({ onOpenRegister }) => {
  return (
    <section id="tentang" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* 1. Company Profile Section (CV. HANYA SATU KATA) */}
        <div id="profil" className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
              PROFIL PERUSAHAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-3">
              CV. HANYA SATU KATA
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Pelaksanaan Konstruksi, Pengadaan Barang/Jasa & Kemitraan Teknis
            </p>
          </div>

          {/* Legalitas & Deskripsi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Deskripsi & Legalitas
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Didirikan melalui <strong>Akta No. 05 pada 07 Januari 2019</strong> dan diperbarui dengan <strong>Akta No. 08 pada 08 Juli 2026</strong>. Berfokus pada layanan pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi ketepatan komitmen dan konsistensi operasional.
              </p>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Fokus Layanan:</p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span>Pelaksanaan konstruksi terpadu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span>Pengadaan barang/jasa proyek</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span>Kemitraan teknis profesional</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Susunan Pengurus */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Susunan Pengurus
                </h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 pb-3 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-bold flex-shrink-0">D</div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase">Direktur</p>
                    <p className="text-sm font-bold text-slate-900">Mustafa Hamid</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold flex-shrink-0">W1</div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase">Wakil Direktur I</p>
                    <p className="text-sm font-bold text-slate-900">Mansur, S</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold flex-shrink-0">W2</div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase">Wakil Direktur II</p>
                    <p className="text-sm font-bold text-slate-900">Rieja Alfath Ramadhan</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold flex-shrink-0">K</div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold uppercase">Komanditer</p>
                    <p className="text-sm font-bold text-slate-900">Maulana Fajri</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Filosofi Nama & Filosofi Penanggalan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Filosofi Nama */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Filosofi Nama</h4>
              </div>
              <p className="text-xs text-slate-500 mb-2 font-semibold uppercase tracking-wider">"Hanya Satu Kata"</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mengakar pada prinsip integritas <strong>"satunya kata dengan perbuatan"</strong> (konsistensi) serta komitmen mutlak (single commitment). Sekali janji kualitas dan batas waktu kerja disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya tanpa kompromi.
              </p>
            </div>

            {/* Filosofi 07 Januari 2019 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Pendirian (07/01/2019)</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kelahiran di <strong>awal tahun</strong> melambangkan <strong>tekad bulat</strong> dan <strong>fokus tunggal</strong> untuk memulai langkah usaha yang terarah sejak hari pertama.
              </p>
            </div>

            {/* Filosofi 08 Juli 2026 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Perubahan (08/07/2026)</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Berada tepat di <strong>pertengahan tahun</strong>, melambangkan <strong>kematangan operasional</strong>, <strong>regenerasi kepemimpinan</strong>, dan <strong>ketegasan arah bisnis</strong> ke depan.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Visi & Misi Section */}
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
                  Menjadi penyedia jasa konstruksi dan pengadaan yang <strong>paling kredibel</strong> dengan reputasi <strong>komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi</strong>.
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
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menjaga konsistensi keselarasan antara <strong>janji teknis, spesifikasi kerja, dan realisasi hasil</strong> di lapangan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Menyelesaikan setiap proyek secara <strong>tepat mutu, tepat volume, dan tepat waktu</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Mengembangkan <strong>kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi</strong>.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Nilai Section */}
        <div id="nilai" className="mb-16">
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
                Satunya kata dengan perbuatan — konsisten antara janji dan realisasi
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
                Single commitment — tekad bulat untuk memenuhi setiap kesepakatan mutu & waktu
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Profesional</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Disiplin, responsif, dan memegang teguh etika profesi dalam setiap pelaksanaan
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Akuntabilitas</h4>
              </div>
              <p className="text-xs text-slate-500 mt-2 ml-10">
                Tepat mutu, tepat volume, tepat waktu — tanpa kompromi dalam eksekusi
              </p>
            </div>
          </div>
        </div>

        {/* 4. Struktur Bisnis Section */}
        <div id="struktur" className="mb-16">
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
};"