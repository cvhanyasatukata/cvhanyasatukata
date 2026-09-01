"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Eye, Target, Trophy, ShieldCheck, Building2, Users, Award, Network, Lightbulb, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Perusahaan: React.FC = () => {
  return (
    <PageLayout>
      <PageHeader 
        title="Profil Perusahaan" 
        subtitle="Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian PT Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya."
        breadcrumb="PERUSAHAAN"
      />

      {/* Sejarah Perusahaan */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">SEJARAH KAMI</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 leading-snug">
                Membangun Legacy Kualitas & Kepercayaan Sejak Awal Berdiri
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mt-4">
                <strong>PT HANYA SATU KATA</strong> didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional. Bermula dari tim kecil yang berdedikasi tinggi di Banda Aceh, kini kami telah melayani berbagai proyek infrastruktur strategis di wilayah Indonesia.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mt-3">
                Setiap proyek bukan sekadar struktur fisik, melainkan juga tentang dampak sosial dan ekonomi bagi masyarakat sekitar. Karena itu, kami menerapkan standar mutu K3 tertinggi, menggunakan material bersertifikat SNI, dan memberdayakan sumber daya manusia lokal di setiap pekerjaan.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {["Berpengalaman", "Terpercaya", "Bersertifikat"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" className="w-full h-80 sm:h-96 object-cover" alt="Tim PT Hanya Satu Kata" />
              </div>
              <div className="absolute -bottom-4 -left-2 sm:left-6 bg-sky-600 text-white p-5 rounded-xl shadow-xl max-w-[230px]">
                <p className="text-3xl font-black text-white">15+</p>
                <p className="text-xs text-sky-100 font-medium mt-0.5">Tahun Pengalaman di Industri Konstruksi & Sertifikasi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section id="visi-misi" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">VISI & MISI</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Fondasi yang Membawa Arah</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-5">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="font-sans font-bold text-xl text-slate-900 mb-3">Visi Perusahaan</h3>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                "Menjadi perusahaan General Contractor & Leveransier terkemuka di Asia Tenggara yang dikenal atas integritas tak tergoyahkan, kualitas tanpa cela, dan kontribusi nyata bagi pembangunan infrastruktur dan SDM konstruksi nasional."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-5">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-sans font-bold text-xl text-slate-900 mb-3">Misi Utama</h3>
              <ul className="text-slate-600 text-sm space-y-2.5">
                <li className="flex gap-2 leading-relaxed"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" /> Menyelesaikan setiap proyek tepat waktu, tepat mutu, dan tepat biaya.</li>
                <li className="flex gap-2 leading-relaxed"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" /> Menerapkan standar K3 yang ketat di seluruh area operasional.</li>
                <li className="flex gap-2 leading-relaxed"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" /> Mengembangkan SDM konstruksi yang kompeten dan bersertifikasi resmi BNSP.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai Inti */}
      <section id="nilai" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">BUILDING EXCELLENCE</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Nilai Inti yang Kami Pegang Teguh</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: ShieldCheck, title: "Integritas", desc: "Jujur dan transparan dalam setiap proses bisnis dan hubungan kerja." },
              { icon: Trophy, title: "Profesionalisme", desc: "Mengedepankan keahlian, disiplin, dan standar industri tertinggi." },
              { icon: Lightbulb, title: "Inovasi", desc: "Terus beradaptasi dengan teknologi dan metode konstruksi terkini." },
              { icon: Building2, title: "Mutu Utama", desc: "Kualitas hasil kerja adalah prioritas utama di atas segalanya." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all text-center group">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1.5">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section id="struktur" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">ORGANISASI</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Struktur Manajemen Profesional</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Ir. Fazli, S.T., M.M.", role: "Chief Executive Officer", img: "https://i.pravatar.cc/300?img=12", dept: "Direksi" },
              { name: "Dr. Aulia Rahman, S.T., M.T.", role: "Chief Operational Officer", img: "https://i.pravatar.cc/300?img=33", dept: "Operasi" },
              { name: "Cut Nadia, S.E., M.B.A.", role: "Chief Financial Officer", img: "https://i.pravatar.cc/300?img=45", dept: "Keuangan" },
              { name: "Rizki Pratama, S.Kom.", role: "Director of Technology", img: "https://i.pravatar.cc/300?img=68", dept: "IT & Logistik" },
              { name: "Budi Santoso, S.T.", role: "Project Director", img: "https://i.pravatar.cc/300?img=53", dept: "Konstruksi" },
              { name: "Dewi Lestari, S.T., M.T.", role: "Head of Quality Control", img: "https://i.pravatar.cc/300?img=44", dept: "Quality" },
              { name: "Ahmad Fauzi, S.Kom.", role: "Head of Procurement", img: "https://i.pravatar.cc/300?img=59", dept: "Pengadaan" },
              { name: "Siti Aminah, S.Psi.", role: "Head of HR & Training", img: "https://i.pravatar.cc/300?img=47", dept: "SDM" },
            ].map((p, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.name} />
                </div>
                <div className="p-5 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2 py-0.5 rounded">{p.dept}</span>
                  <h4 className="font-sans font-bold text-slate-900 mt-2 text-sm">{p.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategi Bisnis */}
      <section id="strategi" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">STRATEGY</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Strategi Bisnis Kami</h2>
            <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { num: "01", title: "Kualitas Tanpa Kompromi", desc: "Setiap material, proses, dan hasil kerja melalui QC ketat berstandar nasional dan internasional." },
              { num: "02", title: "Efisiensi Biaya Proyek", desc: "Pengelolaan RAB yang transparan dan optimasi sumber daya untuk memberikan harga kompetitif." },
              { num: "03", title: "Pengembangan SDM Berkelanjutan", desc: "Investasi pelatihan dan sertifikasi berkelanjutan agar SDM selalu relevan dengan industri." },
            ].map((s, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-500 transition-all">
                <div className="text-4xl font-black text-sky-600/20 mb-3">{s.num}</div>
                <h3 className="font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Penghargaan & Sertifikat */}
      <section id="penghargaan" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">ACHIEVEMENTS</span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 mb-10">Penghargaan & Legalitas Resmi</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {["Akta Pendirian PT", "NIB Resmi OSS", "SBU Konstruksi LPJK", "Lisensi LSP BNSP", "Sertifikat K3 Srategis", "ISO 9001:2015", "PWU Anak Perusahaan", "Tanda Daftar Perusahaan"].map((cert, i) => (
              <div key={i} className="bg-white p-5 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-sky-500 transition-colors shadow-sm">
                <ShieldCheck className="w-7 h-7 text-sky-600" />
                <span className="text-xs font-bold text-slate-800 text-center leading-tight">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Perusahaan;
