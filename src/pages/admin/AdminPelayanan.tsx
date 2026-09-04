"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { Truck, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataStore, useSupabaseData, Service } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";

const ICON_LIST = ["Building2", "PencilRuler", "HardHat", "Building", "Lightbulb", "GraduationCap"];

const AdminPelayanan: React.FC = () => {
  const { data: services, loading, refresh } = useSupabaseData<Service>(() => dataStore.getServices(), ["services"]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<Service, "id"> & { id?: string }>({
    icon: "Building2",
    title: "",
    description: "",
    features: ["", "", ""],
  });

  const startCreate = () => {
    setForm({ icon: "Building2", title: "", description: "", features: ["", "", ""] });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (id: string) => {
    const s = services.find((x) => x.id === id);
    if (!s) return;
    const features = [...s.features];
    while (features.length < 3) features.push("");
    setForm({ ...s, features });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      showError("Judul dan deskripsi wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const cleanFeatures = form.features.filter((f) => f.trim());
      const payload: Service = {
        id: editing || crypto.randomUUID(),
        icon: form.icon,
        title: form.title,
        description: form.description,
        features: cleanFeatures,
      };
      await dataStore.upsertService(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Layanan diperbarui" : "Layanan ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus layanan ini?")) return;
    try {
      await dataStore.deleteService(id);
      await refresh();
      showSuccess("Layanan dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal?")) return;
    try {
      await dataStore.resetServices();
      await refresh();
      showSuccess("Data layanan direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Data Pelayanan</h2>
            <p className="text-sm text-slate-500">Kelola layanan di halaman Publik. Total: {services.length} layanan · Tersimpan di Supabase</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline" className="border-slate-300">
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button onClick={startCreate} className="bg-sky-600 hover:bg-sky-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Layanan
            </Button>
          </div>
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
          <Truck className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-sky-900">Sinkronisasi Cloud</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Data real-time di <a href="/pelayanan" target="_blank" rel="noreferrer" className="underline font-medium">/pelayanan</a>.
            </p>
          </div>
        </div>

        {showForm && (
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">{editing ? "Edit Layanan" : "Layanan Baru"}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Judul *</Label>
                  <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Cth: Kontraktor Gedung" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Ikon</Label>
                  <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm">
                    {ICON_LIST.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Deskripsi *</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Deskripsi singkat layanan..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Fitur / Poin Layanan</Label>
                {form.features.map((f, idx) => (
                  <Input
                    key={idx}
                    value={f}
                    onChange={(e) => {
                      const newFeatures = [...form.features];
                      newFeatures[idx] = e.target.value;
                      setForm({ ...form, features: newFeatures });
                    }}
                    placeholder={`Fitur ${idx + 1}`}
                  />
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => setForm({ ...form, features: [...form.features, ""] })}>
                  <Plus className="w-3.5 h-3.5 mr-1.5" /> Tambah Fitur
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
          {loading && services.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">Memuat data dari Supabase...</div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Layanan</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Ikon</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Fitur</th>
                  <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {services.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-slate-900">{s.title}</p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{s.description}</p>
                    </td>
                    <td className="px-5 py-4 text-xs font-mono text-slate-600">{s.icon}</td>
                    <td className="px-5 py-4 text-xs text-slate-600">{s.features.length} poin</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <a href="/pelayanan" target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Lihat di Website">
                          <Eye className="w-4 h-4" />
                        </a>
                        <button onClick={() => startEdit(s.id)} className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(s.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {services.length === 0 && !loading && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-sm text-slate-500">
                      Belum ada layanan. Klik "Tambah Layanan" untuk membuat.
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

export default AdminPelayanan;
