"use client";

import React, { useState, useEffect } from "react";
import { FolderKanban, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataStore, useSupabaseData, Project, ProjectIconKey } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";
import { AdminHeader } from "@/components/admin/AdminHeader";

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
  const { data: projects, loading, refresh } = useSupabaseData<Project>(() => dataStore.getProjects(), ["projects"]);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<Project, "id"> & { id?: string }>({
    title: "",
    category: "Kontraktor",
    location: "",
    year: new Date().getFullYear().toString(),
    status: "Selesai",
    iconType: "sd",
    iconBg: "bg-gradient-to-br from-sky-500 to-blue-800",
  });

  const startCreate = () => {
    setForm({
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

  const startEdit = (id: string) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    setForm({ ...p });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) {
      showError("Judul dan lokasi wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const payload: Project = {
        id: editing || crypto.randomUUID(),
        title: form.title,
        category: form.category,
        location: form.location,
        year: form.year,
        status: form.status,
        iconType: form.iconType,
        iconBg: form.iconBg,
      };
      await dataStore.upsertProject(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Proyek diperbarui" : "Proyek ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus proyek ini?")) return;
    try {
      await dataStore.deleteProject(id);
      await refresh();
      showSuccess("Proyek dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal? Semua perubahan akan hilang.")) return;
    try {
      await dataStore.resetProjects();
      await refresh();
      showSuccess("Data proyek direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Data Proyek</h2>
            <p className="text-sm text-slate-500">Kelola proyek di halaman Publik. Total: {projects.length} proyek · Tersimpan di Supabase</p>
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
            <p className="text-sm font-medium text-sky-900">Sinkronisasi Cloud</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Data tersimpan permanen di Supabase. Halaman publik <a href="/proyek" target="_blank" rel="noreferrer" className="underline font-medium">/proyek</a> update otomatis real-time.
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
                <Button type="submit" disabled={saving} className="bg-sky-600 hover:bg-sky-700">
                  <Save className="w-4 h-4 mr-2" /> {saving ? "Menyimpan..." : "Simpan"}
                </Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {loading && projects.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">Memuat data dari Supabase...</div>
          ) : (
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
                {projects.length === 0 && !loading && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-sm text-slate-500">
                      Belum ada proyek. Klik "Tambah Proyek" untuk membuat.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
              </div>
          );
        };
        
        export default AdminProyek;
