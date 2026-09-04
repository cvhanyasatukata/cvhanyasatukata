"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { FolderKanban, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDataStore, dataStore, defaultProjects, ProjectIconKey } from "@/lib/dataStore";
import { showSuccess } from "@/utils/toast";

const ICON_OPTIONS: { value: ProjectIconKey; label: string }[] = [
  { value: "sd", label: "Sekolah" },
  { value: "rektorat", label: "Gedung Rektorat" },
  { value: "pertanian", label: "Prasarana Pertanian" },
  { value: "nikah", label: "Balai Nikah" },
  { value: "ponpes", label: "Rumah Susun Ponpes" },
];

const COLOR_OPTIONS = [
  { value: "bg-gradient-to-br from-amber-400 to-orange-600", label: "Amber" },
  { value: "bg-gradient-to-br from-sky-500 to-blue-800", label: "Blue" },
  { value: "bg-gradient-to-br from-emerald-500 to-green-800", label: "Green" },
  { value: "bg-gradient-to-br from-violet-500 to-purple-800", label: "Violet" },
  { value: "bg-gradient-to-br from-rose-500 to-pink-800", label: "Rose" },
];

const AdminProyek: React.FC = () => {
  const [projects, refresh] = useDataStore(() => dataStore.getProjects(), ["hsk_admin_projects"]);
  const [editing, setEditing] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    id: 0,
    title: "",
    category: "Kontraktor",
    location: "",
    year: new Date().getFullYear().toString(),
    status: "Selesai",
    iconType: "sd" as ProjectIconKey,
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-800",
  });

  const startCreate = () => {
    setForm({
      id: Date.now(),
      title: "",
      category: "Kontraktor",
      location: "",
      year: new Date().getFullYear().toString(),
      status: "Selesai",
      iconType: "sd",
      iconBg: "bg-gradient-to-br from-sky-500 to-blue-800",
    });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (id: number) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    setForm({
      id: p.id,
      title: p.title,
      category: p.category,
      location: p.location,
      year: p.year,
      status: p.status,
      iconType: p.iconType,
      iconBg: p.iconBg,
    });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) {
      showSuccess("Judul dan lokasi wajib diisi");
      return;
    }
    const updated = editing
      ? projects.map((p) => (p.id === editing ? { ...form } : p))
      : [...projects, { ...form }];
    dataStore.setProjects(updated);
    setShowForm(false);
    setEditing(null);
    refresh();
    showSuccess(editing ? "Proyek diperbarui" : "Proyek ditambahkan");
  };

  const handleDelete = (id: number) => {
    if (!confirm("Hapus proyek ini?")) return;
    dataStore.setProjects(projects.filter((p) => p.id !== id));
    refresh();
    showSuccess("Proyek dihapus");
  };

  const handleReset = () => {
    if (!confirm("Reset ke data awal? Perubahan akan hilang.")) return;
    dataStore.resetProjects();
    refresh();
    showSuccess("Data proyek direset");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Data Proyek</h2>
            <p className="text-sm text-slate-500">Kelola proyek di halaman Publik. Total: {projects.length} proyek</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline" className="border-slate-300">
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button onClick={startCreate} className="bg-sky-600 hover:bg-sky-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Proyek
            </Button>
          </div>
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
          <FolderKanban className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-sky-900">Halaman Publik</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Data akan langsung tampil di <a href="/proyek" target="_blank" rel="noreferrer" className="underline font-medium">/proyek</a>. Refresh halaman publik setelah edit.
            </p>
          </div>
        </div>

        {showForm && (
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">{editing ? "Edit Proyek" : "Proyek Baru"}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 space-y-2">
                <Label className="text-xs font-bold uppercase">Judul Proyek *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Cth: Pembangunan Gedung X" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Lokasi *</Label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Cth: Banda Aceh" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Tahun</Label>
                <Input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2024" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Kategori</Label>
                <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Kontraktor" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Status</Label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm">
                  <option value="Selesai">Selesai</option>
                  <option value="Berjalan">Berjalan</option>
                  <option value="Aktif">Aktif</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Ikon</Label>
                <select value={form.iconType} onChange={(e) => setForm({ ...form, iconType: e.target.value as ProjectIconKey })} className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm">
                  {ICON_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Warna</Label>
                <select value={form.iconBg} onChange={(e) => setForm({ ...form, iconBg: e.target.value })} className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm">
                  {COLOR_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
                <Button type="submit" className="bg-sky-600 hover:bg-sky-700">
                  <Save className="w-4 h-4 mr-2" /> Simpan
                </Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Judul</th>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Lokasi</th>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Status</th>
                <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">{p.title}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{p.category} · {p.year}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{p.location}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${p.status === "Selesai" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <a href="/proyek" target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Lihat di Website">
                        <Eye className="w-4 h-4" />
                      </a>
                      <button onClick={() => startEdit(p.id)} className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-sm text-slate-500">
                    Belum ada proyek. Klik "Tambah Proyek" untuk membuat.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProyek;
