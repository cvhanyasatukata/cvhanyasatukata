"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HskLogo } from "@/components/landing/HskLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Truck, 
  Building2, 
  Briefcase, 
  Newspaper, 
  Users, 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  LogOut, 
  ExternalLink,
  ShieldCheck,
  FileSpreadsheet,
  AlertCircle,
  Bell,
  Trash2,
  Edit
} from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

interface Applicant {
  id: string;
  name: string;
  nik: string;
  skema: string;
  date: string;
  phone: string;
  status: "Menunggu" | "Terverifikasi" | "Lulus Uji" | "Ditolak";
}

interface OrderRequest {
  id: string;
  client: string;
  item: string;
  volume: string;
  date: string;
  value: string;
  status: "Draft" | "Diproses" | "Terkirim";
}

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "skk" | "leveransier" | "proyek" | "karir" | "news">("dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample state for SKK applicants
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: "SKK-2024-001",
      name: "Ir. Muhammad Rizky, S.T.",
      nik: "1171012304910002",
      skema: "Pelaksana Lapangan Pekerjaan Gedung",
      date: "30 Agu 2024",
      phone: "081269012345",
      status: "Terverifikasi",
    },
    {
      id: "SKK-2024-002",
      name: "Zulfikar A.Md.",
      nik: "1171021408890001",
      skema: "Ahli K3 Konstruksi (Muda)",
      date: "29 Agu 2024",
      phone: "085277112233",
      status: "Menunggu",
    },
    {
      id: "SKK-2024-003",
      name: "Cut Sarah Maulida, S.T.",
      nik: "1171035511940003",
      skema: "Quantity Surveyor & Estimator",
      date: "28 Agu 2024",
      phone: "081398765432",
      status: "Lulus Uji",
    },
    {
      id: "SKK-2024-004",
      name: "Hendra Wijaya",
      nik: "1171041902880004",
      skema: "Juru Gambar / Drafter BIM",
      date: "27 Agu 2024",
      phone: "082165438901",
      status: "Ditolak",
    },
  ]);

  // Sample state for Leveransier Orders
  const [orders, setOrders] = useState<OrderRequest[]>([
    {
      id: "PO-HSK-881",
      client: "PT Nusa Bangun Raya",
      item: "Batu Pecah Agregat A & Pasir Pasang",
      volume: "120 Dump Truck (840 m³)",
      date: "31 Agu 2024",
      value: "Rp 185.000.000",
      status: "Diproses",
    },
    {
      id: "PO-HSK-882",
      client: "Dinas PUPR Wilayah I",
      item: "Besi Beton Ulir SNI Dia. 16mm & 12mm",
      volume: "35 Ton",
      date: "30 Agu 2024",
      value: "Rp 440.000.000",
      status: "Terkirim",
    },
    {
      id: "PO-HSK-883",
      client: "CV Mega Pratama Aceh",
      item: "Sewa Excavator PC200 + Operator",
      volume: "200 Jam Kerja",
      date: "29 Agu 2024",
      value: "Rp 65.000.000",
      status: "Diproses",
    },
  ]);

  const updateStatus = (id: string, newStatus: Applicant["status"]) => {
    setApplicants(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
    showSuccess(`Status pendaftar ${id} diperbarui menjadi "${newStatus}"`);
  };

  const filteredApplicants = applicants.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.nik.includes(searchQuery) ||
    a.skema.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row text-slate-800 font-sans">
      
      {/* Sidebar Admin */}
      <aside className="w-full md:w-64 bg-[#0f172a] text-slate-300 flex flex-col justify-between border-r border-slate-800">
        <div>
          {/* Top Brand */}
          <div className="p-5 border-b border-slate-800">
            <HskLogo size="sm" lightMode={true} />
            <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 text-[10px] font-bold tracking-wider uppercase">
              <ShieldCheck className="w-3 h-3" /> Panel Administrator
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-xs font-semibold">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "dashboard" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard Utama</span>
            </button>

            <button
              onClick={() => setActiveTab("skk")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "skk" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4" />
                <span>Pendaftar SKK BNSP</span>
              </div>
              <Badge variant="secondary" className="bg-sky-950 text-sky-300 text-[10px] px-1.5 py-0 border border-sky-800">
                {applicants.length}
              </Badge>
            </button>

            <button
              onClick={() => setActiveTab("leveransier")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "leveransier" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4" />
                <span>Pesanan Leveransier</span>
              </div>
              <Badge variant="secondary" className="bg-slate-800 text-slate-300 text-[10px] px-1.5 py-0">
                {orders.length}
              </Badge>
            </button>

            <button
              onClick={() => setActiveTab("proyek")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "proyek" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Manajemen Proyek</span>
            </button>

            <button
              onClick={() => setActiveTab("karir")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "karir" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Pelamar Karir</span>
            </button>

            <button
              onClick={() => setActiveTab("news")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === "news" ? "bg-sky-600 text-white shadow" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>Kelola Berita/Artikel</span>
            </button>
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/portal-publik"
            className="flex items-center justify-between text-xs text-slate-400 hover:text-sky-400 p-2 rounded hover:bg-slate-800/60 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" /> Buka Portal Publik
            </span>
            <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded">/publik</span>
          </Link>

          <Link
            to="/"
            className="flex items-center justify-between text-xs text-slate-400 hover:text-sky-400 p-2 rounded hover:bg-slate-800/60 transition-colors"
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-3.5 h-3.5" /> Kembali ke Web Utama
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top bar header */}
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-black text-slate-900 uppercase font-sans tracking-tight">
              {activeTab === "dashboard" && "Dashboard Monitoring Operasional"}
              {activeTab === "skk" && "Data Registrasi Peserta Uji BNSP (SKK)"}
              {activeTab === "leveransier" && "Permintaan Pasokan Material & Rental Alat"}
              {activeTab === "proyek" && "Daftar Pelaksanaan Proyek Konstruksi"}
              {activeTab === "karir" && "Database Pelamar & Rekrutmen"}
              {activeTab === "news" && "Publikasi Berita & Dokumentasi Lapangan"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900">Administrator HSK</p>
              <p className="text-[10px] text-slate-500">PT Hanya Satu Kata (Banda Aceh)</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-900 text-sky-400 font-bold flex items-center justify-center text-xs border border-sky-400">
              AD
            </div>
          </div>
        </header>

        {/* Dynamic Body */}
        <main className="p-6 flex-1 overflow-y-auto space-y-6">
          
          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Peserta SKK</p>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">128 Peserta</h3>
                    <span className="text-[11px] text-emerald-600 font-semibold">+18 minggu ini</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Order Leveransier</p>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">Rp 1.84 Milyar</h3>
                    <span className="text-[11px] text-sky-600 font-semibold">12 Pengiriman Aktif</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Truck className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Proyek Fisik Berjalan</p>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">6 Titik Lokasi</h3>
                    <span className="text-[11px] text-slate-600 font-semibold">Progress rata-rata 68%</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pelamar Masuk</p>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">45 Berkas</h3>
                    <span className="text-[11px] text-amber-600 font-semibold">7 Belum di-review</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Briefcase className="w-6 h-6" />
                  </div>
                </div>

              </div>

              {/* Quick Table: Latest SKK Registrations */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Pendaftaran Sertifikasi BNSP Terbaru</h3>
                    <p className="text-xs text-slate-500">Antrian verifikasi berkas Tempat Uji Kompetensi (TUK)</p>
                  </div>
                  <Button size="sm" onClick={() => setActiveTab("skk")} className="bg-slate-900 text-sky-400 hover:bg-slate-800 text-xs">
                    Lihat Semua ({applicants.length})
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold uppercase border-b">
                      <tr>
                        <th className="p-3.5">ID Reg</th>
                        <th className="p-3.5">Nama Peserta</th>
                        <th className="p-3.5">NIK KTP</th>
                        <th className="p-3.5">Skema Sertifikasi</th>
                        <th className="p-3.5">No. WhatsApp</th>
                        <th className="p-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {applicants.map((a) => (
                        <tr key={a.id} className="hover:bg-slate-50/80">
                          <td className="p-3.5 font-mono font-bold text-slate-900">{a.id}</td>
                          <td className="p-3.5 font-bold text-slate-900">{a.name}</td>
                          <td className="p-3.5 font-mono text-slate-600">{a.nik}</td>
                          <td className="p-3.5 text-slate-700">{a.skema}</td>
                          <td className="p-3.5 font-mono">{a.phone}</td>
                          <td className="p-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              a.status === "Terverifikasi" ? "bg-blue-100 text-blue-700" :
                              a.status === "Lulus Uji" ? "bg-emerald-100 text-emerald-700" :
                              a.status === "Menunggu" ? "bg-amber-100 text-amber-700" :
                              "bg-rose-100 text-rose-700"
                            }`}>
                              {a.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Leveransier & Material Supplies Widget */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Status Suplai &amp; Pengadaan Leveransier</h3>
                    <p className="text-xs text-slate-500">Monitoring logistik armada material &amp; alat berat</p>
                  </div>
                  <Button size="sm" onClick={() => setActiveTab("leveransier")} variant="outline" className="text-xs">
                    Kelola Order
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {orders.map((o) => (
                    <div key={o.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-slate-700">{o.id}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">{o.status}</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900">{o.client}</h4>
                      <p className="text-xs text-slate-600 line-clamp-1">{o.item}</p>
                      <div className="text-xs font-semibold text-slate-800 pt-2 border-t flex justify-between">
                        <span>Volume: {o.volume}</span>
                        <span className="text-sky-700 font-bold">{o.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SKK MANAGEMENT */}
          {activeTab === "skk" && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <Input
                    placeholder="Cari nama, NIK, atau skema..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-9 text-xs"
                  />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Button 
                    size="sm" 
                    onClick={() => showSuccess("Data pendaftar SKK berhasil diekspor ke Excel!")}
                    variant="outline" 
                    className="text-xs gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Ekspor Data (XLS)
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto border rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 font-semibold uppercase border-b">
                    <tr>
                      <th className="p-3">ID Registrasi</th>
                      <th className="p-3">Nama Lengkap & NIK</th>
                      <th className="p-3">Skema Keahlian BNSP</th>
                      <th className="p-3">Tgl Daftar</th>
                      <th className="p-3">Kontak WA</th>
                      <th className="p-3">Status Uji</th>
                      <th className="p-3 text-center">Aksi Verifikasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredApplicants.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-slate-900">{item.id}</td>
                        <td className="p-3">
                          <p className="font-bold text-slate-900">{item.name}</p>
                          <p className="font-mono text-[11px] text-slate-500">NIK: {item.nik}</p>
                        </td>
                        <td className="p-3 text-slate-700 font-medium">{item.skema}</td>
                        <td className="p-3 text-slate-500">{item.date}</td>
                        <td className="p-3 font-mono text-sky-700">{item.phone}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            item.status === "Terverifikasi" ? "bg-blue-100 text-blue-700" :
                            item.status === "Lulus Uji" ? "bg-emerald-100 text-emerald-700" :
                            item.status === "Menunggu" ? "bg-amber-100 text-amber-700" :
                            "bg-rose-100 text-rose-700"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => updateStatus(item.id, "Terverifikasi")}
                              title="Setujui Berkas (Terverifikasi)"
                              className="p-1.5 rounded bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                              <Clock className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateStatus(item.id, "Lulus Uji")}
                              title="Lulus Uji & Terbit Sertifikat"
                              className="p-1.5 rounded bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateStatus(item.id, "Ditolak")}
                              title="Tolak / Berkas Belum Lengkap"
                              className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: LEVERANSIER ORDERS */}
          {activeTab === "leveransier" && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Daftar Surat Pesanan (PO) &amp; Pengadaan</h3>
                  <p className="text-xs text-slate-500">Pasokan agregat, pasir, besi baja, dan rental alat berat</p>
                </div>
                <Button 
                  size="sm" 
                  onClick={() => showSuccess("Form tambah pesanan baru siap diisi!")}
                  className="bg-sky-600 hover:bg-sky-700 text-white text-xs gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Order Masuk
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {orders.map((ord) => (
                  <div key={ord.id} className="p-4 rounded-xl border border-slate-200 bg-white hover:border-sky-500 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sky-700 text-xs">{ord.id}</span>
                        <span className="text-[10px] text-slate-400">| Tgl: {ord.date}</span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 mt-1">{ord.client}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Item: <strong className="text-slate-800">{ord.item}</strong> ({ord.volume})</p>
                    </div>

                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0">
                      <div className="text-right">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Nilai Kontrak</p>
                        <p className="text-sm font-black text-slate-900">{ord.value}</p>
                      </div>
                      <Badge className="bg-sky-100 text-sky-800 border-none font-bold text-xs">{ord.status}</Badge>
                      <Button size="sm" variant="outline" className="text-xs h-8">Update Status</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROYEK, KARIR, NEWS */}
          {(activeTab === "proyek" || activeTab === "karir" || activeTab === "news") && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Modul Manajemen {activeTab.toUpperCase()}</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Sistem database operasional telah terintegrasi dengan server utama PT Hanya Satu Kata. Anda dapat menambahkan konten baru melalui tombol di bawah.
              </p>
              <div className="pt-2">
                <Button 
                  onClick={() => showSuccess(`Modul ${activeTab.toUpperCase()} siap menerima entri baru.`)}
                  className="bg-slate-900 text-sky-400 hover:bg-slate-800 text-xs font-bold uppercase px-6"
                >
                  + Tambah Entri {activeTab}
                </Button>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
};

export default AdminPanel;