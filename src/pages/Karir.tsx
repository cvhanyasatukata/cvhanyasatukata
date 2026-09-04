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

      {/* Lowongan */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">POSISI TERSEDIA</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Lowongan Kerja yang Sedang Dibuka</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          
          <div className="space-y-3 max-w-5xl mx-auto">
            {jobs.map((job, i) => (
              <div key={i} id={job.slug} className="scroll-mt-32 bg-white border border-slate-200 rounded-xl p-5 hover:border-sky-500 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between group">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600">
                      <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-sky-600" /> {job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-sky-600" /> {job.location}</span>
                      <span className={`flex items-center gap-1 ${job.type === "Kontrak" ? "text-amber-600" : "text-emerald-600"}`}>
                        <Clock className="w-3.5 h-3.5" /> {job.type}
                      </span>
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white text-xs font-bold uppercase w-full sm:w-auto flex-shrink-0">
                  Lamar Sekarang <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-slate-900 rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto text-white shadow-xl border border-slate-700">
            <h3 className="text-xl sm:text-2xl font-sans font-black">Tidak Menemukan Posisi yang Cocok?</h3>
            <p className="text-slate-300 text-sm mt-2">Kirimkan CV dan portofolio Anda. Kami akan menghubungi ketika ada posisi yang sesuai.</p>
            <Button className="mt-5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase px-6 h-11">
              Kirim Lamaran Umum <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Karir;
