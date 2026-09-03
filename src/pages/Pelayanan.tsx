"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Truck, HardHat, Building2, ShieldCheck, Wrench, PackageCheck, CheckCircle } from "lucide-react";

const Pelayanan: React.FC = () => {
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
                  <ul className="space-y-2 flex-1">
                    {service.features.map((f, j) => (
                      <li key={j} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </PageLayout>
  );
};

export default Pelayanan;
