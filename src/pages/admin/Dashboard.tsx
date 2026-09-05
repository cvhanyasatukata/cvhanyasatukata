"use client";

import React from "react";
import AdminLayout from "./AdminLayout";
import {
  Users,
  FolderKanban,
  Briefcase,
  Newspaper,
  FileText,
  TrendingUp,
  Eye,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Home,
  Truck
} from "lucide-react";

const stats = [
  { label: "Total Pengunjung", value: "2,847", change: "+12%", up: true, icon: Eye, color: "sky" },
  { label: "Pendaftaran", value: "156", change: "+8%", up: true, icon: FileText, color: "emerald" },
  { label: "Lowongan Aktif", value: "0", change: "0%", up: false, icon: Briefcase, color: "amber" },
  { label: "Berita", value: "0", change: "0%", up: false, icon: Newspaper, color: "violet" },
];

const recentActivity = [
  { id: 1, action: "Pendaftaran baru", user: "Andi Saputra", time: "2 jam lalu", type: "user" },
  { id: 2, action: "Mengunjungi halaman Proyek", user: "Pengunjung", time: "3 jam lalu", type: "pageview" },
  { id: 3, action: "Pendaftaran baru", user: "Budi Santoso", time: "5 jam lalu", type: "user" },
  { id: 4, action: "Mengunjungi halaman Karir", user: "Pengunjung", time: "6 jam lalu", type: "pageview" },
  { id: 5, action: "Pendaftaran baru", user: "Dewi Lestari", time: "1 hari lalu", type: "user" },
];

const quickActions = [
  { label: "Tambah Proyek", href: "/admin/proyek/create", icon: FolderKanban, color: "bg-sky-600 hover:bg-sky-700" },
  { label: "Kelola Lowongan", href: "/admin/karir", icon: Briefcase, color: "bg-emerald-600 hover:bg-emerald-700" },
  { label: "Tambah Berita", href: "/admin/news/create", icon: Newspaper, color: "bg-violet-600 hover:bg-violet-700" },
  { label: "Lihat Pendaftaran", href: "/admin/pendaftaran", icon: FileText, color: "bg-amber-600 hover:bg-amber-700" },
];

const Dashboard: React.FC = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
            <p className="text-sm text-slate-500">Selamat datang di Panel Admin CV Hanya Satu Kata</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            const colorClasses: Record<string, { bg: string; text: string; icon: string }> = {
              sky: { bg: "bg-sky-50", text: "text-sky-600", icon: "bg-sky-100" },
              emerald: { bg: "bg-emerald-50", text: "text-emerald-600", icon: "bg-emerald-100" },
              amber: { bg: "bg-amber-50", text: "text-amber-600", icon: "bg-amber-100" },
              violet: { bg: "bg-violet-50", text: "text-violet-600", icon: "bg-violet-100" },
            };
            const colors = colorClasses[stat.color] || colorClasses.sky;

            return (
              <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div className={`flex items-center gap-0.5 text-xs font-bold ${stat.up ? "text-emerald-600" : "text-slate-400"}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Aktivitas Terbaru</h3>
              <button className="text-xs text-sky-600 hover:text-sky-700 font-medium">Lihat Semua</button>
            </div>
            <div className="divide-y divide-slate-100">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === "user" ? "bg-emerald-100 text-emerald-600" : "bg-sky-100 text-sky-600"
                  }`}>
                    {activity.type === "user" ? <Users className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                    <p className="text-xs text-slate-500">{activity.user}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-4">Aksi Cepat</h3>
            <div className="space-y-2.5">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <a
                    key={idx}
                    href={action.href}
                    className={`flex items-center gap-3 p-3 rounded-lg text-white font-medium text-sm transition-colors ${action.color}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{action.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Website Stats */}
            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Statistik Website</h4>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Pengunjung Hari Ini</span>
                  <span className="font-bold text-slate-900">127</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Pengunjung Minggu Ini</span>
                  <span className="font-bold text-slate-900">892</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Total Pengunjung</span>
                  <span className="font-bold text-slate-900">12,458</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Halaman Paling Dilihat</span>
                  <span className="font-bold text-sky-600">Proyek</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Sections */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <h3 className="font-bold text-slate-900">Navigasi Halaman Publik</h3>
            <p className="text-xs text-slate-500 mt-0.5">Kelola konten untuk setiap halaman di website</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-slate-100">
            {[
              { label: "Home", href: "/", icon: Home },
              { label: "Perusahaan", href: "/perusahaan", icon: Users },
              { label: "Proyek", href: "/proyek", icon: FolderKanban },
              { label: "Pelayanan", href: "/pelayanan", icon: Truck },
              { label: "Karir", href: "/karir", icon: Briefcase },
              { label: "News", href: "/news", icon: Newspaper },
            ].map((page) => {
              const Icon = page.icon;
              return (
                <a
                  key={page.href}
                  href={page.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-5 text-center hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-sky-100 group-hover:text-sky-600 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-sky-600">{page.label}</span>
                  <span className="text-[10px] text-slate-400">Kelola</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
