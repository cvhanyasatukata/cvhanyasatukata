"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { Briefcase, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataStore, useSupabaseData, JobPosition } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";

const AdminKarir: React.FC = () => {
  const { data: jobs, loading, refresh } = useSupabaseData<JobPosition>(() => dataStore.getJobs(), ["job_positions"]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<JobPosition, "id"> & { id?: string }>({
    slug: "",
    title: "",
    type: "Full Time",
    location: "Banda Aceh",
    available: false,
    description: "",
    requirements: [""],
  });

  const startCreate = () => {
    setForm({ slug: "", title: "", type: "Full Time", location: "Banda Aceh", available: false, description: "", requirements: [""] });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (id: string) => {
    const j = jobs.find((x) => x.id === id);
    if (!j) return;
    setForm({
      ...j,
      requirements: j.requirements.length > 0 ? j.requirements : [""],
    });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showError("Judul posisi wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const cleanReqs = form.requirements.filter((r) => r.trim());
      const payload: JobPosition = {
        id: editing || crypto.randomUUID(),
        slug: form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        title: form.title,
        type: form.type,
        location: form.location,
        available: form.available,
        description: form.description,
        requirements: cleanReqs,
      };
      await dataStore.upsertJob(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Lowongan diperbarui" : "Lowongan ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus lowongan ini?")) return;
    try {
      await dataStore.deleteJob(id);
      await refresh();
      showSuccess("Lowongan dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const toggleAvailable = async (id: string) => {
    try {
      const j = jobs.find((x) => x.id === id);
      if (!j) return;
      await dataStore.upsertJob({ ...j, available: !j.available });
      await refresh();
      showSuccess("Status lowongan diubah");
    } catch (err) {
      showError("Gagal update: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal?")) return;
    try {
      await dataStore.resetJobs();
      await refresh();
      showSuccess("Data lowongan direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Lowongan Kerja</h2>
            <p className="text-sm text-slate-500">
              Total: {jobs.length} posisi · Tersedia: {jobs.filter((j) => j.available).length} · Segera: {jobs.filter((j) => !j.available).length} · Tersimpan di Supabase
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline" className="border-slate-300">
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button onClick={startCreate} className="bg-sky-600 hover:bg-sky-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Posisi
            </Button>
          </div>
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
          <Briefcase className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-sky-900">Sinkronisasi Cloud</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Posisi <strong>tersedia</strong> muncul di section "Sedang Dibuka", lainnya di "Akan Datang". Tampil di <a href="/karir" target="_blank" rel="noreferrer" className="underline font-medium">/karir</a>.
            </p>
          </div>
        </div>

        {showForm && (
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">{editing ? "Edit Posisi" : "Posisi Baru"}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Judul Posisi *</Label>
                  <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Cth: Project Manager" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Slug (URL anchor)</Label>
                  <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="Otomatis dari judul" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Tipe</Label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm">
                    <option value="Full Time">Full Time</option>
                    <option value="Kontrak">Kontrak</option>
                    <option value="Magang">Magang</option>
                    <option value="Harian Lepas">Harian Lepas</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Lokasi</Label>
                  <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Banda Aceh" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label className="text-xs font-bold uppercase flex items-center gap-2">
                    <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="w-4 h-4" />
                    Lowongan Tersedia / Dibuka
                  </Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Deskripsi</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Deskripsi singkat posisi..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Persyaratan</Label>
                {form.requirements.map((r, idx) => (
                  <Input
                    key={idx}
                    value={r}
                    onChange={(e) => {
                      const newReqs = [...form.requirements];
                      newReqs[idx] = e.target.value;
                      setForm({ ...form, requirements: newReqs });
                    }}
                    placeholder={`Persyaratan ${idx + 1}`}
                  />
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => setForm({ ...form, requirements: [...form.requirements, ""] })}>
                  <Plus className="w-3.5 h-3.5 mr-1.5" /> Tambah Persyaratan
                </Button>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
                <Button type="submit" disabled={saving} className="bg-sky-600 hover:bg-sky-700">
                  <Save className="w-4 h-4 mr-2" /> {saving ? "Menyimpan..." : "Simpan"}
                </Button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          {loading && jobs.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">Memuat data dari Supabase...</div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Posisi</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Tipe / Lokasi</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((j) => (
                  <tr key={j.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-slate-900">{j.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">#{j.slug}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs text-slate-700">{j.type}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{j.location}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${j.available ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                        {j.available ? "Tersedia" : "Belum Tersedia"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => toggleAvailable(j.id)} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Toggle Status">
                          <Power className="w-4 h-4" />
                        </button>
                        <a href="/karir" target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Lihat di Website">
                          <Eye className="w-4 h-4" />
                        </a>
                        <button onClick={() => startEdit(j.id)} className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(j.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {jobs.length === 0 && !loading && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-sm text-slate-500">
                      Belum ada lowongan. Klik "Tambah Posisi" untuk membuat.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminKarir;
