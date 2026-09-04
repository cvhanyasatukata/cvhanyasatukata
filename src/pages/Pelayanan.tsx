"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Building2, PencilRuler, HardHat, Building, Lightbulb, GraduationCap, CheckCircle } from "lucide-react";

const Pelayanan: React.FC = () => {
  return (
    <PageLayout>
      <PageHeader 
        title="Layanan Unggulan" 
        subtitle="Solusi terintegrasi untuk kebutuhan konstruksi, teknologi, dan pengembangan SDM konstruksi Anda."
        breadcrumb="PELAYANAN"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Building2, title: "Kontraktor Umum", 
                desc: "Pelayanan konstruksi umum yang mencakup pembangunan, perbaikan, dan pemeliharaan berbagai jenis proyek bangunan dengan standar mutu tinggi dan tepat waktu.",
                features: ["Manajemen Proyek Terpadu", "Pelaksanaan Sesuai Standar SNI", "Pengawasan Mutu & Waktu"]
              },
              {
                icon: PencilRuler, title: "Rancang dan Bangun", 
                desc: "Layanan desain dan konstruksi terintegrasi dari konsep gambar kerja hingga pelaksanaan pembangunan, memberikan solusi efisien dengan satu pintu koordinasi.",
                features: ["Desain Arsitektur & Struktur", "Gambar Kerja (DED) & RAB", "Eksekusi Pembangunan Terkoordinasi"]
              },
              {
                icon: HardHat, title: "Kontraktor Sipil", 
                desc: "Spesialisasi pekerjaan infrastruktur sipil seperti jalan, jembatan, drainase, dan pekerjaan tanah dengan tenaga ahli berpengalaman dan peralatan modern.",
                features: ["Pekerjaan Jalan & Jembatan", "Saluran Drainase & Irigasi", "Pekerjaan Tanah & Pondasi"]
              },
              {
                icon: Building, title: "Kontraktor Gedung", 
                desc: "Pembangunan gedung bertingkat, fasilitas umum, perkantoran, dan kawasan residensial dengan standar keselamatan, estetika, dan efisiensi energi modern.",
                features: ["Pondasi & Struktur Beton Bertulang", "Pekerjaan Arsitektur & MEP", "Konstruksi Gedung Bertingkat"]
              },
              {
                icon: Lightbulb, title: "Teknologi dan Inovasi", 
                desc: "Pemanfaatan teknologi terkini dalam perencanaan dan pelaksanaan konstruksi, termasuk BIM, digitalisasi proyek, dan material inovatif ramah lingkungan.",
                features: ["Building Information Modeling (BIM)", "Digital Project Management", "Material Ramah Lingkungan"]
              },
              {
                icon: GraduationCap, title: "Program Magang", 
                desc: "Program magang bagi mahasiswa dan fresh graduate untuk mendapatkan pengalaman kerja nyata di bidang konstruksi, didukung bimbingan dari praktisi profesional.",
                features: ["Bimbingan Praktisi Profesional", "Pengalaman Kerja Lapangan", "Sertifikat & Portofolio Proyek"]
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