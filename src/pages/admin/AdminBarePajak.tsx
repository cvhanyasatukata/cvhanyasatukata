"use client";

import React from "react";
import AdminLayout from "./AdminLayout";

const AdminBarePajak: React.FC = () => {
  return (
    <AdminLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pajak</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data pajak dan informasi terkait</p>
          </div>
        </div>

        <section className="py-24 bg-slate-50 min-h-[500px] rounded-xl border border-slate-200">
          <div className="container mx-auto max-w-2xl px-4 text-center">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6.286-4.286c.5-.5.5-1.283 0-1.783l-2.857-2.857a1.5 1.5 0 0 0-2.121 0l-1.428 1.428A8.967 8.967 0 0 1 18 9.75c0 1.533-.57 3.033-1.594 4.208a1.5 1.5 0 0 1-2.082 0C5.57 12.783 5 11.283 5 9.75 5 6.283 6.283 3.75 9.75 3.75m0 3.75c.5.5 1 .606 1.414.293l2.857 2.857a1.5 1.5 0 0 1 0 2.121l-2.857 2.857c-.5.5-.5 1.283 0 1.783l2.857 2.857a8.987 8.987 0 0 1-2.121 0 8.987 8.987 0 0 1-2.121 0z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Data Tidak Tersedia</h3>
            <p className="text-slate-500 text-lg">Saat ini data pajak belum tersedia. Silakan coba lagi nanti atau hubungi administrator untuk informasi lebih lanjut.</p>
            <div className="mt-8 pt-8 border-t border-slate-200">
              <p className="text-slate-400 text-sm">
                {new Date().getFullYear()} CV Hanya Satu Kata. Semua hak cipta terlindungi.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
};

export default AdminBarePajak;