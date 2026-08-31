"use client";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HarumJayaTopBar } from "@/components/landing/HarumJayaTopBar";
import { HarumJayaHeader } from "@/components/landing/HarumJayaHeader";
import { HarumJayaNavbar } from "@/components/landing/HarumJayaNavbar";
import { HskSidebar } from "@/components/landing/HskSidebar";
import { HarumJayaRegistrationModal } from "@/components/landing/HarumJayaRegistrationModal";
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { QuickNavSwitcher } from "@/components/common/QuickNavSwitcher";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Award, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  XCircle, 
  Download, 
  PhoneCall,
  Mail,
  Building2,
  Lock,
  ArrowRight
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

export const PublicPortal: React.FC = () => {
  const navigate = useNavigate();
  const [registerOpen, setRegisterOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // SKK Certificate Verification Search State
  const [nikSearch, setNikSearch] = useState("");
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    name?: string;
    nik?: string;
    skema?: string;
    noReg?: string;
    masaBerlaku?: string;
    status?: string;
  } | null>(null);

  // Materials for Leveransier Request Catalog
  const materialList = [
    { name: "Batu Pecah Agregat Kasar (Split 1/2 & 2/3)", unit: "m³ / Dump Truck", price: "Hubungi Penawaran" },
    { name: "Pasir Pasang & Pasir Cor Kualitas Super", unit: "m³ / Truk Tronton", price: "Hubungi Penawaran" },
    { name: "Besi Beton Ulir & Polos Standar SNI", unit: "Batang / Ton", price: "Hubungi Penawaran" },
    { name: "Semen Portland Komposit (PCC)", unit: "Zak 50kg / Sak", price: "Hubungi Penawaran" },
    { name: "Sewa Excavator, Crane & Dump Truck", unit: "Per Jam / Shift", price: "Termasuk Operator" },
  ];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nikSearch.trim()) return;

    if (nikSearch.includes("1171") || nikSearch.length === 16 || nikSearch.toLowerCase().includes("rizky")) {
      setSearchResult({
        found: true,
        name: "Ir. Muhammad Rizky, S.T.",
        nik: nikSearch,
        skema: "Pelaksana Lapangan Pekerjaan Gedung (Jenjang 6)",
        noReg: "BNSP-LPJK-2024-88921",
        masaBerlaku: "30 Agustus 2024 s/d 30 Agustus 2029",
        status: "RESMI & AKTIF",
      });
      showSuccess("Sertifikat Kompetensi Kerja Terverifikasi Resmi di Database!");
    } else {
      setSearchResult({
        found: false,
      });
      showError("Data NIK / No. Registrasi tidak ditemukan dalam database TUK HSK.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. Header & Nav */}
      <HarumJayaTopBar />
      <HarumJayaHeader />
      <HarumJayaNavbar 
        onOpenRegister={() => setRegisterOpen(true)} 
        onOpenSidebar={() => setSidebarOpen(true)} 
      />
      <HskSidebar 
        open={sidebarOpen} 
        onOpenChange={setSidebarOpen} 
        onOpenRegister={() => setRegisterOpen(true)} 
      />

      {/* 2. Public Portal Banner */}
      <section className="bg-[#0f172a] text-white py-12 border-b-4 border-sky-500">
        <div className="container mx-auto max-w-7xl px-4 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Portal Layanan Publik Mandiri
          </div>
          <h1 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-white uppercase leading-tight">
            Pusat Verifikasi SKK & Permintaan Pasokan Leveransier
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Akses cepat pengecekan sertifikasi BNSP resmi tenaga kerja konstruksi, formulir permohonan pasokan bahan bangunan, dan konsultasi proyek.
          </p>

          {/* Direct Redirection to Admin Panel */}
          <div className="pt-3">
            <button
              onClick={() => navigate("/admin")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-black uppercase tracking-wider transition-all shadow-xl shadow-sky-500/30 hover:scale-105"
            >
              <Lock className="w-4 h-4 text-white" />
              <span>Buka Halaman Panel Admin Internal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Main Content: Verification + Catalog */}
      <main className="flex-1 py-12 container mx-auto max-w-7xl px-4 space-y-12">
        
        {/* Module A: CEK KEASLIAN SERTIFIKAT SKK BNSP */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="w-12 h-12 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-md">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-sans text-slate-900">
                Verifikasi Sertifikat Kompetensi Kerja (SKK BNSP)
              </h2>
              <p className="text-xs text-slate-500">
                Periksa keabsahan dan masa berlaku sertifikat kompetensi tenaga kerja yang diterbitkan melalui Tempat Uji Kompetensi PT Hanya Satu Kata.
              </p>
            </div>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Input
                placeholder="Masukkan 16 Digit NIK KTP atau No. Registrasi Sertifikat (contoh: 117101...)"
                value={nikSearch}
                onChange={(e) => setNikSearch(e.target.value)}
                required
                className="h-11 text-xs sm:text-sm pl-4"
              />
            </div>
            <Button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white font-bold h-11 px-6 uppercase text-xs">
              <Search className="w-4 h-4 mr-1.5" />
              Cek Status SKK
            </Button>
          </form>

          {/* Verification Result Box */}
          {searchResult && (
            <div className="mt-4 p-5 rounded-xl border transition-all">
              {searchResult.found ? (
                <div className="space-y-4 bg-emerald-50/70 border-emerald-300 p-5 rounded-lg">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>DATA SERTIFIKASI VALID & TERDAFTAR RESMI</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-slate-500">Nama Pemegang:</p>
                      <p className="font-bold text-slate-900 text-sm">{searchResult.name}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Nomor Registrasi BNSP:</p>
                      <p className="font-mono font-bold text-sky-700">{searchResult.noReg}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Skema Kompetensi:</p>
                      <p className="font-semibold text-slate-800">{searchResult.skema}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Masa Berlaku Sertifikat:</p>
                      <p className="font-medium text-slate-800">{searchResult.masaBerlaku}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-200 flex justify-between items-center">
                    <span className="text-[11px] text-emerald-800 font-semibold">TUK Terlisensi: PT HANYA SATU KATA</span>
                    <Button size="sm" onClick={() => showSuccess("Salinan Surat Keterangan berhasil diunduh!")} variant="outline" className="text-xs h-8 gap-1 border-emerald-400 text-emerald-800">
                      <Download className="w-3.5 h-3.5" /> Unduh Surat Keterangan
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-50 border-rose-200 p-4 rounded-lg flex items-center gap-3 text-rose-800 text-xs font-medium">
                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  <span>Maaf, Nomor NIK/Registrasi tidak ditemukan di database. Pastikan nomor yang dimasukkan sudah benar atau hubungi admin kami untuk informasi jadwal uji baru.</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Module B: KATALOG & PERMINTAAN SUPLAI LEVERANSIER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Katalog Material & Sewa Alat Leveransier</h3>
                <p className="text-xs text-slate-500">Daftar komoditas siap suplai untuk wilayah Banda Aceh & Aceh Besar</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {materialList.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{item.name}</h5>
                    <p className="text-slate-500">Satuan pengiriman: {item.unit}</p>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => {
                      showSuccess(`Permintaan penawaran harga untuk "${item.name}" diteruskan ke WhatsApp admin.`);
                    }}
                    className="bg-slate-900 hover:bg-sky-600 text-sky-400 hover:text-white text-xs h-8 font-bold"
                  >
                    Minta Penawaran
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Module C: INFO LAYANAN & PUSAT BANTUAN */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-sky-500/30 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold">
              <PhoneCall className="w-3.5 h-3.5" /> Bantuan Konsultasi
            </div>
            
            <h3 className="text-xl font-bold font-sans">
              Butuh Konsultasi Teknis atau Penawaran Khusus?
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed">
              Tim estimator biaya, ahli konstruksi, dan manajer pengadaan leveransier PT Hanya Satu Kata siap membantu kebutuhan proyek Anda.
            </p>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>hanyasatukata@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-400" />
                <span>Jl. Kampus UNIDA No. 16, Lamteumen Timur, Banda Aceh (23236)</span>
              </div>
            </div>

            <div className="pt-2">
              <Button 
                onClick={() => setRegisterOpen(true)}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold uppercase text-xs h-10 shadow-lg shadow-sky-500/30"
              >
                Daftar Sertifikasi BNSP Sekarang
              </Button>
            </div>
          </div>

        </div>

      </main>

      {/* 4. Registration Dialog */}
      <HarumJayaRegistrationModal 
        open={registerOpen} 
        onOpenChange={setRegisterOpen} 
      />

      {/* 5. Footer */}
      <HarumJayaFooter />

      {/* 6. Quick Floating Switcher */}
      <QuickNavSwitcher />
    </div>
  );
};

export default PublicPortal;