"use client";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Users, BarChart3, FileText, Settings, ExternalLink } from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";

export default function PanelAdmin() {
  const navigate = useNavigate();
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    if (!loading && isAdmin) {
      navigate("/admin/dashboard");
    }
  }, [navigate, isAdmin, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-sky-600/20 border border-sky-500/30 mb-6">
            <Shield className="w-10 h-10 text-sky-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Panel Administrator
          </h1>
          <p className="text-slate-400">
            CV Hanya Satu Kata — Sistem Manajemen Konten
          </p>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="group bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6 opacity-60">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-700/50 flex items-center justify-center">
                <ExternalLink className="w-6 h-6 text-slate-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-400 font-semibold mb-1">Login Admin</h3>
                <p className="text-sm text-slate-500">Akses terbatas</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6 opacity-60">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-700/50 flex items-center justify-center">
                <Users className="w-6 h-6 text-slate-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-400 font-semibold mb-1">Pengguna</h3>
                <p className="text-sm text-slate-500">Kelola akun</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6 opacity-60">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-700/50 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-slate-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-400 font-semibold mb-1">Statistik</h3>
                <p className="text-sm text-slate-500">Data analitik</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6 opacity-60">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-700/50 flex items-center justify-center">
                <Settings className="w-6 h-6 text-slate-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-slate-400 font-semibold mb-1">Pengaturan</h3>
                <p className="text-sm text-slate-500">Konfigurasi sistem</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-slate-800/30 backdrop-blur border border-slate-700/50 rounded-xl p-5">
          <div className="flex items-start gap-4">
            <FileText className="w-5 h-5 text-sky-400 mt-0.5" />
            <div>
              <h4 className="text-white font-medium mb-1">Akses Terbatas</h4>
              <p className="text-sm text-slate-400">
                Hanya personal berwenang yang memiliki kredensial dapat mengakses panel admin.
                Hubungi administrator jika Anda mengalami kesulitan login.
              </p>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="text-sm text-slate-500 hover:text-sky-400 transition-colors"
          >
            ← Kembali ke Website
          </a>
        </div>
      </div>
    </div>
  );
}