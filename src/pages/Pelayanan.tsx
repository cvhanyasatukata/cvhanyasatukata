"use client";

import React, { useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { HarumJayaRegistrationModal } from "@/components/landing/HarumJayaRegistrationModal";
import { Truck, HardHat, Building2, ShieldCheck, Wrench, ArrowRight, PackageCheck, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Pelayanan: React.FC = () => {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  return (
    <PageLayout>
      <PageHeader 
        title="Layanan Unggulan" 
        subtitle="Solusi terintegrasi untuk kebutuhan konstruksi, leveransier material, dan pengembangan SDM konstruksi Anda."
        breadcrumb="PELAYANAN"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Building2, title: "Konstruksi Gedung", 
                desc: "Pembangunan struktur bangunan bertingkat, fasilitas umum, perkantoran, hingga kawasan residensial dengan standar mutu dan estetika modern.",
                features: ["Pondasi & Struktur Beton Bertulang", "Pekerjaan Arsitektur & MEP", "Manajemen Konstruksi Profesional"]
              },
              {
                icon: Truck, title: "Leveransier Material & Alat", 
                desc: "Penyediaan pasokan material berkualitas SNI dan alat berat konstruksi terlengkap untuk mendukung kelancaran dan kecepatan proyek Anda.",
                features: ["Material Agregat, Baja, Semen SNI", "Sewa Alat Berat + Operator Bersertifikat", "Logistik Pengiriman Tepat Waktu"]
              },
              {
                icon: PackageCheck, title: "Suplai Material Konstruksi",
                desc: "Penyediaan material konstruksi berkualitas SNI dengan harga kompetitif dan pengiriman tepat waktu untuk kelancaran proyek Anda.",
                features: ["Semen, Baja, Agregat Bersertifikat SNI", "Material Finishing & Interior", "Pemesanan Grosir & Eceran"]
              },
              {
                icon: HardHat, title: "Arsitektur & Konsultasi Desain", 
                desc: "Tim arsitek profesional siap merancang konsep visual, gambar kerja 3D (BIM), hingga penghitungan struktur dan RAB (Rencana Anggaran Biaya).",
                features: ["Desain 3D & Rendering Visual", "Gambar Kerja Arsitektur (DED)", "Konsultasi Struktur Tahan Gempa"]
              },
              {
                icon: ShieldCheck, title: "Konsultan K3 & Pengawas Proyek", 
                desc: "Layanan supervisi Ahli K3 dan Pengawas Pekerjaan untuk memastikan keamanan, kepatuhan regulasi, dan mutu pekerjaan di lapangan.",
                features: ["Ahli K3 Konstruksi (Sertifikat Depnaker)", "Pengawas Struktur & Arsitektur", "Audit & Safety Induction Berkala"]
              },
              {
                icon: Wrench, title: "Renovasi & Pemeliharaan Bangunan", 
                desc: "Jasa renovasi total, perluasan, dan pemeliharaan rutin untuk bangunan komersial, industri, dan fasilitas publik secara berkala.",
                features: ["Renovasi Struktur & Interior", "Maintenance Gedung Berkala", "Perbaikan & Retrofitting Bangunan"]
              },
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-sky-500 transition-all group flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center mb-5 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {service.features.map((f, j) => (
                      <li key={j} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => setRegisterModalOpen(true)}
                    variant="outline"
                    className="w-full border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white font-bold text-xs uppercase h-10"
                  >
                    Daftar Sekarang <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alur Kerja Sama */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="relative h-72 lg:h-96 w-full">
              <img src="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover" alt="Tim Konstruksi" />
              <div className="absolute top-5 left-5 bg-sky-600 text-white px-3 py-1 rounded-md text-xs font-bold shadow-md">
                Mitra Konstruksi & Leveransier
              </div>
            </div>
            <div className="p-6 sm:p-10 lg:p-12">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">ALUR KERJA SAMA</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 leading-snug">
                Dari Konsultasi Awal Hingga Proyek Selesai Tepat Waktu
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mt-3">
                Setiap tahapan kerja sama berjalan transparan, terukur, dan profesional demi kepuasan serta hasil terbaik untuk investasi Anda.
              </p>
              <ol className="space-y-4 mt-6">
                {[
                  { step: "1", title: "Konsultasi & Survei Lokasi", desc: "Diskusi kebutuhan mendetail dan asesmen langsung di lokasi proyek." },
                  { step: "2", title: "Desain & Penawaran Resmi", desc: "Penyusunan gambar kerja, RAB terperinci, dan surat penawaran sah." },
                  { step: "3", title: "Pelaksanaan & Quality Control", desc: "Pengerjaan sesuai time schedule dengan monitoring mutu berkala." },
                  { step: "4", title: "Serah Terima & Garansi", desc: "Penyerahan hasil akhir beserta garansi pemeliharaan pascaproyek." },
                ].map((s, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-sky-400 font-bold flex items-center justify-center text-sm">{s.step}</div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{s.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <Button onClick={() => setRegisterModalOpen(true)} className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase px-6 h-11">
                  Ajukan Penawaran Sekarang <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HarumJayaRegistrationModal
        open={registerModalOpen}
        onOpenChange={setRegisterModalOpen}
      />
    </PageLayout>
  );
};

export default Pelayanan;
