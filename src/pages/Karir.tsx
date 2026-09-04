"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Briefcase, MapPin, Clock, ArrowRight, Heart, GraduationCap, Users, Trophy, DollarSign, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Karir: React.FC = () => {
  const jobs = [
    { slug: "manager-proyek", title: "Manager Proyek", type: "Full Time", location: "Banda Aceh", dept: "Manajemen" },
    { slug: "site-manager", title: "Site Manager", type: "Full Time", location: "Site Project", dept: "Operasional" },
    { slug: "manajemen-konstruksi", title: "Manajemen Konstruksi", type: "Full Time", location: "Banda Aceh", dept: "Manajemen" },
    { slug: "site-engineer", title: "Site Engineer", type: "Full Time", location: "Site Project", dept: "Teknik" },
    { slug: "secretary", title: "Secretary", type: "Full Time", location: "Banda Aceh", dept: "Administrasi" },
    { slug: "hr-development", title: "HR Development", type: "Full Time", location: "Banda Aceh", dept: "Human Resources" },
    { slug: "quality-control", title: "Quality Control", type: "Full Time", location: "Site Project", dept: "Quality" },
    { slug: "auditor", title: "Auditor", type: "Full Time", location: "Banda Aceh", dept: "Keuangan" },
    { slug: "finance", title: "Finance", type: "Full Time", location: "Banda Aceh", dept: "Keuangan" },
    { slug: "administrasi", title: "Administrasi", type: "Full Time", location: "Banda Aceh", dept: "Administrasi" },
    { slug: "pelaksana-struktur", title: "Pelaksana Struktur", type: "Full Time", location: "Site Project", dept: "Operasional" },
    { slug: "pelaksana-arsitektur", title: "Pelaksana Arsitektur", type: "Full Time", location: "Site Project", dept: "Arsitektur" },
    { slug: "surveyor", title: "Surveyor", type: "Kontrak", location: "Site Project", dept: "Teknik" },
    { slug: "me-plumbing", title: "ME & Plumbing", type: "Full Time", location: "Site Project", dept: "Teknik" },
    { slug: "procurement", title: "Procurement", type: "Full Time", location: "Banda Aceh", dept: "Pengadaan" },
    { slug: "logistik", title: "Logistik", type: "Full Time", location: "Banda Aceh", dept: "Leveransier" },
    { slug: "operator", title: "Operator", type: "Kontrak", location: "Site Project", dept: "Operasional" },
    { slug: "driver", title: "Driver", type: "Kontrak", location: "Banda Aceh", dept: "Operasional" },
  ];

  const benefits = [
    { icon: DollarSign, title: "Gaji Kompetitif", desc: "Take home pay di atas rata-rata industri dengan evaluasi kinerja berkala." },
    { icon: Shield, title: "Asuransi & Kesehatan", desc: "BPJS Kesehatan & Ketenagakerjaan, tunjangan kesehatan, dan perlindungan kerja lengkap." },
    { icon: GraduationCap, title: "Pelatihan & Sertifikasi", desc: "Fasilitas BNSP, K3, dan bimtek teknis gratis untuk pengembangan karir jangka panjang." },
    { icon: Heart, title: "Lingkungan Profesional", desc: "Tim yang suportif, kultur kerja kolaboratif, dan jenjang karir yang jelas dan transparan." },
    { icon: Trophy, title: "Tunjangan Prestasi", desc: "Bonus kinerja, tunjangan hari raya, dan insentif proyek untuk tim terbaik." },
    { icon: Users, title: "Tim Solid & Dinamis", desc: "Bergabung dengan profesional muda yang energik, inovatif, dan saling mendukung." },
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Karir & Lowongan Kerja" 
        subtitle="Bergabunglah bersama tim profesional kami. Bangun masa depan karier Anda di industri konstruksi dan leveransier Indonesia."
        breadcrumb="KARIR"
      />

      {/* Benefit */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">WHY JOIN US?</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Benefit & Keuntungan Karyawan</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-500 transition-all text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-sans font-bold text-base text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lowongan - Coming Soon */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">POSISI TERSEDIA</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Lowongan Kerja yang Sedang Dibuka</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          
          {/* Pesan Belum Tersedia */}
          <div className="max-w-2xl mx-auto text-center bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-10 sm:p-14">
            <div className="w-16 h-16 mx-auto rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mb-5 border border-sky-200">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-sans font-black text-slate-900">
              Belum Ada Posisi Lowongan Saat Ini
            </h3>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-md mx-auto">
              Saat ini belum ada posisi yang dibutuhkan. Namun kami selalu terbuka untuk menerima talenta terbaik yang ingin bergabung.
            </p>
            <div className="mt-6">
              <Button className="bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white font-bold text-xs uppercase px-6 h-11">
                Kirim Lamaran Umum <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <p className="text-[11px] text-slate-500 mt-4 italic">
              *Tim HRD kami akan menghubungi Anda ketika ada posisi yang sesuai dengan kualifikasi.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Karir;
