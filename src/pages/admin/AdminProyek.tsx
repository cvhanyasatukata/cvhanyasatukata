"use client";

import React from "react";
import AdminLayout from "./AdminLayout";
import { FolderKanban, Plus, Edit2, Trash2, Eye, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminProyek: React.FC = () => {
  const proyek = [
    { id: 1, title: "Revitasi SD Negeri 1 Calang", status: "Aktif", date: "2024-01-15" },
    { id: 2, title: "Pembangunan Gedung Rektorat (ISBI)", status: "Aktif", date: "2023-06-20" },
    { id: 3, title: "Pembangunan Prasarana Pertanian", status: "Aktif", date: "2023-03-10" },
    { id: 4, title: "Pembangunan Gedung Balai Nikah KUA", status: "Aktif", date: "2020-11-05" },
    { id: 5, title: "Pembangunan Rumah Susun Ponpes", status: "Aktif", date: "2022-08-22" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Data Proyek</h2>
            <p className="text-sm text-slate-500">Kelola proyek di halaman Publik</p>
          </div>
          <Button className="bg-sky-600 hover:bg-sky-700">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Proyek
          </Button>
        </div>

        {/* Info Banner */}
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
          <FolderKanban className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-sky-900">Halaman Publik</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Data di bawah akan ditampilkan di halaman <a href="/proyek" target="_blank" className="underline font-medium">/proyek</a> pada website publik.
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Judul Proyek</th>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Status</th>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Tanggal</th>
                <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {proyek.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">{p.title}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">{p.date}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <a href="/proyek" target="_blank" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Lihat di Website">
                        <Eye className="w-4 h-4" />
                      </a>
                      <button className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Navigation to Public Page */}
        <div className="flex items-center justify-between bg-slate-100 rounded-lg p-4">
          <p className="text-sm text-slate-600">Lihat tampilan di website publik:</p>
          <a href="/proyek" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-700">
            <ExternalLink className="w-4 h-4" />
            Buka /proyek
          </a>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProyek;
