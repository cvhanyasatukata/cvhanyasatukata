"use client";

import React from "react";
import { ShieldCheck, Building2, Users, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StructureValuesProps {
  onOpenRegister: () => void;
}

export const HarumJayaStructureValues: React.FC<StructureValuesProps> = ({ onOpenRegister }) => {
  return (
    <section id="struktur-nilai" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* Struktur Perusahaan */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div>
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">STRUKTUR ORGANISASI</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-2">Tim Pengelola</h2>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              Tim pengelola PT Hanya Satu Kata terdiri dari profesional terlatih dengan pengalaman luas di industri konstruksi dan leveransier. Setiap anggota tim memiliki peran spesifik dalam menjalankan misi perusahaan.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-600" /> Staff
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-sky-600" /> Manajemen
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-600" /> Sertifikasi
              </div>
            </div>
          </div>

          <div>
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">NILAI PERUSAHAAN</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-2">Kami Berkomitmen</h2>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              Nilai-nilai inti menjadi fondasi setiap keputusan dan operasi di PT Hanya Satu Kata. Kami mendorong budaya integritas, inovasi, dan ekselensi dalam setiap proyek kami tangani.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-1 mt-3">
              <li className="text-sm">Integritas dalam setiap transaksi</li>
              <li className="text-sm">Kualitas tanpa kompromi</li>
              <li className="text-sm">Pelayanan yang responsif</li>
              <li className="text-sm">Kepatuhan standar</li>
            </ul>
          </div>

          <div>
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">VISI & MISI</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 leading-snug mt-2">Mewujudkan Ekselusi</h2>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              PT Hanya Satu Kata berkomitmen menjadi mitra terpercaya dalam pengembangan proyek konstruksi dengan standar mutu ter tinggi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div>
                <h3 className="font-bold text-slate-800">Visi</h3>
                <p className="text-sm text-slate-600">Menjadi perusahaan kontraktor dan leveransier terkemuka di Indonesia yang dikenal dengan integritas, inovasi, dan standar mutu terbaik.</p>
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Misi</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  <li className="text-sm">Menyediakan jasa konstruksi terintegrated dan terpercaya</li>
                  <li className="text-sm">Mengoptimalkan pasokan material dan alat berat</li>
                  <li className="text-sm">Menyelenggarakan uji kompetensi BNSP yang profesional</li>
                  <li className="text-sm">Menciptakan nilai berkelanjutan bagi stakeholder</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="pt-8 border-t border-slate-200">
          <div className="flex items-center gap-3 bg-sky-50 rounded-lg p-6">
            <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-sky-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Bersama Kami Bangun Masa Depan</h3>
              <p className="text-slate-600 text-sm">
                Siap bekerja sama untuk proyek konstruksi terintegrated dan sertifikasi kompetensi terpercaya?
              </p>
            </div>
            <Button
              onClick={onOpenRegister}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-10 shadow-md shadow-sky-600/20"
            >
              Daftar Sertifikasi BNSP
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};