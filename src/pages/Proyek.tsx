"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Filter } from "lucide-react";

type ProjectIconKey = "sd" | "rektorat" | "pertanian" | "nikah" | "ponpes";

const ProjectSymbol: React.FC<{ type: ProjectIconKey; bg: string }> = ({ type, bg }) => {
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${bg} overflow-hidden`}>
      {/* Decorative grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <pattern id={`grid-${type}`} width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#grid-${type})`} />
      </svg>

      {/* Decorative corner shapes */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      {/* Main symbol */}
      <div className="relative z-10">
        {type === "sd" && (
          <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-36 sm:h-36">
            {/* School building */}
            <rect x="20" y="40" width="60" height="45" fill="white" />
            {/* Roof - triangle */}
            <polygon points="15,42 50,18 85,42" fill="white" />
            {/* Flag pole */}
            <rect x="49" y="10" width="2" height="20" fill="white" />
            <polygon points="51,12 62,16 51,20" fill="#fbbf24" />
            {/* Door */}
            <rect x="44" y="60" width="12" height="25" fill={bg.includes("amber") ? "#f59e0b" : "#1e40af"} />
            {/* Windows */}
            <rect x="26" y="50" width="10" height="10" fill={bg.includes("amber") ? "#f59e0b" : "#1e40af"} />
            <rect x="64" y="50" width="10" height="10" fill={bg.includes("amber") ? "#f59e0b" : "#1e40af"} />
            <rect x="26" y="65" width="10" height="10" fill={bg.includes("amber") ? "#f59e0b" : "#1e40af"} />
            <rect x="64" y="65" width="10" height="10" fill={bg.includes("amber") ? "#f59e0b" : "#1e40af"} />
            {/* Base */}
            <rect x="15" y="83" width="70" height="5" fill="white" />
          </svg>
        )}

        {type === "rektorat" && (
          <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-36 sm:h-36">
            {/* Main building */}
            <rect x="25" y="35" width="50" height="55" fill="white" />
            {/* Top floor accent */}
            <rect x="25" y="35" width="50" height="8" fill="#bfdbfe" />
            {/* Columns */}
            <rect x="30" y="48" width="3" height="40" fill="#1e3a8a" />
            <rect x="40" y="48" width="3" height="40" fill="#1e3a8a" />
            <rect x="50" y="48" width="3" height="40" fill="#1e3a8a" />
            <rect x="60" y="48" width="3" height="40" fill="#1e3a8a" />
            <rect x="67" y="48" width="3" height="40" fill="#1e3a8a" />
            {/* Roof - triangle */}
            <polygon points="20,37 50,18 80,37" fill="white" />
            {/* Pediment detail */}
            <rect x="46" y="22" width="8" height="15" fill="#1e3a8a" />
            {/* Steps */}
            <rect x="20" y="88" width="60" height="4" fill="white" />
            <rect x="18" y="86" width="64" height="3" fill="#bfdbfe" />
          </svg>
        )}

        {type === "pertanian" && (
          <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-36 sm:h-36">
            {/* Sun */}
            <circle cx="50" cy="28" r="10" fill="#fbbf24" />
            {/* Mountains/hills */}
            <path d="M 10 75 Q 30 55 50 70 Q 70 55 90 75 L 90 90 L 10 90 Z" fill="#86efac" />
            {/* Rice stalks */}
            <g stroke="white" strokeWidth="2" fill="none" strokeLinecap="round">
              <line x1="30" y1="80" x2="30" y2="60" />
              <line x1="28" y1="62" x2="30" y2="64" />
              <line x1="32" y1="62" x2="30" y2="64" />
              <ellipse cx="30" cy="58" rx="3" ry="5" fill="white" stroke="none" />

              <line x1="50" y1="80" x2="50" y2="55" />
              <line x1="48" y1="58" x2="50" y2="60" />
              <line x1="52" y1="58" x2="50" y2="60" />
              <ellipse cx="50" cy="53" rx="3" ry="5" fill="white" stroke="none" />

              <line x1="70" y1="80" x2="70" y2="60" />
              <line x1="68" y1="62" x2="70" y2="64" />
              <line x1="72" y1="62" x2="70" y2="64" />
              <ellipse cx="70" cy="58" rx="3" ry="5" fill="white" stroke="none" />
            </g>
            {/* Ground */}
            <rect x="10" y="88" width="80" height="6" fill="white" />
          </svg>
        )}

        {type === "nikah" && (
          <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-36 sm:h-36">
            {/* Mosque dome */}
            <path d="M 30 50 Q 30 30 50 30 Q 70 30 70 50 Z" fill="white" />
            {/* Minaret left */}
            <rect x="15" y="35" width="8" height="55" fill="white" />
            <polygon points="15,35 19,28 23,35" fill="white" />
            <circle cx="19" cy="25" r="2" fill="white" />
            {/* Minaret right */}
            <rect x="77" y="35" width="8" height="55" fill="white" />
            <polygon points="77,35 81,28 85,35" fill="white" />
            <circle cx="81" cy="25" r="2" fill="white" />
            {/* Main building */}
            <rect x="25" y="50" width="50" height="40" fill="white" />
            {/* Arched door */}
            <path d="M 42 90 L 42 70 Q 50 60 58 70 L 58 90 Z" fill={bg.includes("violet") ? "#7c3aed" : "#1e40af"} />
            {/* Windows - arches */}
            <path d="M 30 80 L 30 65 Q 34 60 38 65 L 38 80 Z" fill={bg.includes("violet") ? "#7c3aed" : "#1e40af"} />
            <path d="M 62 80 L 62 65 Q 66 60 70 65 L 70 80 Z" fill={bg.includes("violet") ? "#7c3aed" : "#1e40af"} />
            {/* Crescent moon on top */}
            <path d="M 50 18 A 5 5 0 1 0 52 26 A 4 4 0 1 1 50 18 Z" fill="#fbbf24" />
            <line x1="50" y1="10" x2="50" y2="22" stroke="#fbbf24" strokeWidth="1" />
            {/* Base */}
            <rect x="10" y="88" width="80" height="5" fill="white" />
          </svg>
        )}

        {type === "ponpes" && (
          <svg viewBox="0 0 100 100" className="w-28 h-28 sm:w-36 sm:h-36">
            {/* Main building - multi-floor */}
            <rect x="20" y="40" width="60" height="50" fill="white" />
            {/* Floor lines */}
            <line x1="20" y1="55" x2="80" y2="55" stroke={bg.includes("rose") ? "#be185d" : "#1e40af"} strokeWidth="1" />
            <line x1="20" y1="70" x2="80" y2="70" stroke={bg.includes("rose") ? "#be185d" : "#1e40af"} strokeWidth="1" />
            {/* Windows grid */}
            {[45, 60, 75].map((y, row) => (
              <g key={row}>
                {[27, 37, 47, 57, 67].map((x) => (
                  <rect key={`${row}-${x}`} x={x} y={y} width="6" height="6" fill={bg.includes("rose") ? "#fbcfe8" : "#bfdbfe"} />
                ))}
              </g>
            ))}
            {/* Central archway */}
            <path d="M 44 90 L 44 78 Q 50 72 56 78 L 56 90 Z" fill={bg.includes("rose") ? "#be185d" : "#1e40af"} />
            {/* Dome on top */}
            <path d="M 35 40 Q 35 25 50 25 Q 65 25 65 40 Z" fill="white" />
            <path d="M 50 18 A 3 3 0 1 0 51 24 A 2.5 2.5 0 1 1 50 18 Z" fill="#fbbf24" />
            <line x1="50" y1="13" x2="50" y2="22" stroke="#fbbf24" strokeWidth="1" />
            {/* Base */}
            <rect x="15" y="88" width="70" height="4" fill="white" />
          </svg>
        )}
      </div>

      {/* Bottom label band */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-sm py-1.5 px-3">
        <p className="text-white text-[10px] sm:text-xs font-bold tracking-widest text-center uppercase">
          {type === "sd" && "Sekolah"}
          {type === "rektorat" && "Gedung Rektorat"}
          {type === "pertanian" && "Prasarana Pertanian"}
          {type === "nikah" && "Balai Nikah KUA"}
          {type === "ponpes" && "Rumah Susun Ponpes"}
        </p>
      </div>
    </div>
  );
};

const Proyek: React.FC = () => {
  const projects: Array<{
    title: string;
    category: string;
    location: string;
    year: string;
    status: string;
    iconType: ProjectIconKey;
    iconBg: string;
  }> = [
    {
      title: "Revitasi SD Negeri 1 Calang",
      category: "Kontraktor",
      location: "Calang",
      year: "2024",
      status: "Selesai",
      iconType: "sd",
      iconBg: "bg-gradient-to-br from-amber-400 to-orange-600"
    },
    {
      title: "Revitasi SD Negeri 2 Calang",
      category: "Kontraktor",
      location: "Calang",
      year: "2024",
      status: "Selesai",
      iconType: "sd",
      iconBg: "bg-gradient-to-br from-amber-500 to-red-600"
    },
    {
      title: "Pembangunan Gedung Rektorat (ISBI)",
      category: "Kontraktor",
      location: "Banda Aceh",
      year: "2023",
      status: "Selesai",
      iconType: "rektorat",
      iconBg: "bg-gradient-to-br from-sky-500 to-blue-800"
    },
    {
      title: "Pembangunan Prasarana Pertanian",
      category: "Kontraktor",
      location: "Aceh",
      year: "2023",
      status: "Selesai",
      iconType: "pertanian",
      iconBg: "bg-gradient-to-br from-emerald-500 to-green-800"
    },
    {
      title: "Pembangunan Gedung Balai Nikah dan Manasik Haji KUA Kec.Tadu Raya Kabupaten Nagan Raya Tahun Anggaran 2020",
      category: "Kontraktor",
      location: "Tadu Raya, Nagan Raya",
      year: "2020",
      status: "Selesai",
      iconType: "nikah",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-800"
    },
    {
      title: "Pembangunan Rumah Susun Ponpes Mu'jizatul Qur'an Al - Hasanie Asy - Syafi'ie",
      category: "Kontraktor",
      location: "Banda Aceh",
      year: "2022",
      status: "Selesai",
      iconType: "ponpes",
      iconBg: "bg-gradient-to-br from-rose-500 to-pink-800"
    },
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Portofolio Proyek" 
        subtitle="Galeri lengkap proyek konstruksi, leveransier, dan aktivitas sertifikasi yang telah kami selesaikan dengan hasil terbaik."
        breadcrumb="PROYEK"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => {
              return (
                <div key={idx} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all">
                  <div className="relative h-52 overflow-hidden">
                    <ProjectSymbol type={p.iconType} bg={p.iconBg} />
                    <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                      <span className="bg-slate-900/90 text-sky-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">{p.category}</span>
                      <span className={`${p.status === "Selesai" ? "bg-emerald-600/95" : "bg-amber-500/95"} text-white text-[11px] font-bold px-2.5 py-1 rounded-md`}>{p.status}</span>
                    </div>
                    <div className="absolute top-3 left-3 bg-sky-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">{p.year}</div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-sans font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                      {p.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-sky-600" />
                      <span>{p.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {projects.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm">
              <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Proyek tidak ditemukan dengan kriteria tersebut.</p>
            </div>
          )}

        </div>
      </section>
    </PageLayout>
  );
};

export default Proyek;