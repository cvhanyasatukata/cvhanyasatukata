"use client";

import React from "react";
import { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Briefcase, MapPin, Clock, Heart, GraduationCap, Users, Trophy, DollarSign, Shield, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dataStore, useSupabaseData, JobPosition } from "@/lib/dataStore";

const Karir: React.FC = () => {
  const { data: jobs, loading } = useSupabaseData<JobPosition>(() => dataStore.getJobs(), ["job_positions"]);
  const [showMessage, setShowMessage] = useState(false);

  const availableJobs = jobs.filter((j) => j.available);
  const comingSoonJobs = jobs.filter((j) => !j.available);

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

      {showMessage && (
        <div className="bg-sky-50 border border-sky-200 border-l-4 border-l-sky-500 rounded-lg p-4 max-w-3xl mx-auto mb-8 text-sm text-slate-700">
          <p className="font-bold text-slate-900 mb-1">📢 Lowongan Belum Dibuka</p>
          <p>Maaf, saat ini belum ada lowongan kerja yang dibuka. Namun, Anda tetap dapat mengirimkan lamaran umum Anda. Tim HR kami akan menghubungi Anda kembali jika ada posisi yang sesuai dengan kualifikasi Anda.</p>
          <button onClick={() => setShowMessage(false)} className="mt-3 flex items-center gap-1 text-xs text-sky-600 font-bold hover:text-sky-700">
            <X className="w-3.5 h-3.5" /> Tutup
          </button>
        </div>
      )}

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

      {availableJobs.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">DIBUKA</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Posisi yang Sedang Dibuka</h2>
              <div className="w-16 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
            </div>
            <div className="space-y-3 max-w-5xl mx-auto">
              {availableJobs.map((job) => (
                <div key={job.id} id={job.slug} className="scroll-mt-32 bg-white border-2 border-emerald-200 rounded-xl p-5 hover:border-emerald-500 hover:shadow-lg transition-all flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-base text-slate-900">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-600">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider">
                    Lamar Sekarang <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-slate-500 font-bold text-xs uppercase tracking-widest bg-slate-100 border border-slate-300 px-3 py-1 rounded-full">SEGERA</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Posisi yang Akan Datang</h2>
            <p className="text-slate-500 text-sm mt-2">Posisi berikut sedang kami persiapkan. Kirim lamaran umum Anda untuk dipertimbangkan.</p>
            <div className="w-16 h-1 bg-slate-300 mx-auto mt-3 rounded-full" />
          </div>
          
          {loading && comingSoonJobs.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">Memuat lowongan...</div>
          ) : (
            <div className="space-y-3 max-w-5xl mx-auto">
              {comingSoonJobs.map((job) => (
                <div key={job.id} id={job.slug} className="scroll-mt-32 bg-white border border-slate-200 rounded-xl p-5 transition-all flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between opacity-70">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-slate-100 text-slate-400 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-base text-slate-500">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                      </div>
                    </div>
                  </div>
                  <span className="bg-amber-100 text-amber-700 border border-amber-200 text-[10px] font-bold uppercase px-3 py-1.5 rounded-full">
                    Belum Tersedia
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-14 bg-slate-900 rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto text-white shadow-xl border border-slate-700">
            <h3 className="text-xl sm:text-2xl font-sans font-black">Belum Ada Posisi yang Cocok?</h3>
            <p className="text-slate-300 text-sm mt-2">Kirimkan CV dan surat lamaran Anda. Tim HR kami akan mempertimbangkannya untuk posisi yang relevan di masa depan.</p>
                        <Button onClick={() => window.location.href = "https://forms.gle/py5gvLHEsoZGLM2w5"} className="mt-5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-11">
                          Kirim Lamaran Umum
                        </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Karir;
