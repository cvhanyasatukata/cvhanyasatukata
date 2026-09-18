"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { Newspaper, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataStore, useSupabaseData, BarePajakItem } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";

const AdminBarePajak: React.FC = () => {
  const { data: barePajak, loading, refresh } = useSupabaseData<BarePajakItem>(() => dataStore.getBarePajak(), ["bare_pajak"]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<BarePajakItem, "id"> & { id?: string }>({
    title: "",
    description: "",
    content: "",
    category: "Pajak Daerah",
    location: "",
    year: "",
    status: "Aktif",
    iconType: "sd",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-800",
  });

  const startCreate = () => {
    setForm({
      title: "",
      description: "",
      content: "",
      category: "Pajak Daerah",
      location: "",
      year: "",
      status: "Aktif",
      iconType: "sd",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-800",
    });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (id: string) => {
    const bp = barePajak.find((x) => x.id === id);
    if (!bp) return;
    setForm({ ...bp });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showError("Judul pajak wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const payload: BarePajakItem = {
        id: editing || crypto.randomUUID(),
        title: form.title,
        description: form.description,
        content: form.content,
        category: form.category,
        location: form.location,
        year: form.year,
        status: form.status,
        iconType: form.iconType,
        iconBg: form.iconBg,
      };
      await dataStore.upsertBarePajak(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Pajak diperbarui" : "Pajak ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pajak ini?")) return;
    try {
      await dataStore.deleteBarePajak(id);
      await refresh();
      showSuccess("Pajak dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal?")) return;
    try {
      await dataStore.resetBarePajak();
      await refresh();
      showSuccess("Data pajak direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pajak</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data pajak dan informasi terkait</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button size="sm" onClick={startCreate}>
              <Plus className="w-4 h-4 mr-2" /> Tambah
            </Button>
          </div>
        </div>

        {/* Tabel data pajak */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left text-xs font-medium text-slate-500 py-3 px-6">Judul</th>
                <th className="text-left text-xs font-medium text-slate-500 py-3 px-6">Kategori</th>
                <th className="text-left text-xs font-medium text-slate-500 py-3 px-6">Lokasi</th>
                <th className="text-left text-xs font-medium text-slate-500 py-3 px-6">Tahun</th>
                <th className="text-left text-xs font-medium text-slate-500 py-3 px-6">Status</th>
                <th className="text-right text-xs font-medium text-slate-500 py-3 px-6">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {barePajak.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="text-sm font-medium text-slate-800 py-3 px-6">{item.title}</td>
                  <td className="text-sm text-slate-500 py-3 px-6">{item.category}</td>
                  <td className="text-sm text-slate-500 py-3 px-6">{item.location || "-"}</td>
                  <td className="text-sm text-slate-500 py-3 px-6">{item.year || "-"}</td>
                  <td className="text-sm font-medium py-3 px-6">
                    {item.status === "Aktif" ? (
                      <span className="text-green-600 font-medium">Aktif</span>
                    ) : (
                      <span className="text-red-500 font-medium">Non-Aktif</span>
                    )}
                  </td>
                  <td className="text-right py-3 px-6">
                    <button
                      onClick={() => startEdit(item.id)}
                      className="text-sky-600 hover:text-sky-800 text-sm font-medium mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {barePajak.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-slate-400 py-6">
                    Tidak ada data pajak. Klik tombol Tambah untuk menambah.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Form Tambah/Edit */}
        {showForm && (
          <div className="mt-6 bg-slate-50 rounded-lg p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              {editing ? "Edit Pajak" : "Tambah Pajak Baru"}
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <Label>Judul <span className="text-red-500">*</span></Label>
                <Input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Kategori</Label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                >
                  <option value="Pajak Daerah">Pajak Daerah</option>
                  <option value="Pajak Pusat">Pajak Pusat</option>
                </select>
              </div>
              <div>
                <Label>Deskripsi</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500 h-24 resize-none"
                  rows={3}
                ></textarea>
              </div>
              <div>
                <Label>Konten</Label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500 h-32 resize-none"
                  rows={4}
                ></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Lokasi</Label>
                  <Input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Tahun</Label>
                  <Input
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Non-Aktif">Non-Aktif</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ikon Type</Label>
                  <select
                    value={form.iconType}
                    onChange={(e) => setForm({ ...form, iconType: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                  >
                    <option value="sd">sd</option>
                    <option value="rektorat">rektorat</option>
                    <option value="pertanian">pertanian</option>
                    <option value="nikah">nikah</option>
                    <option value="ponpes">ponpes</option>
                  </select>
                </div>
                <div>
                  <Label>Ikon Background</Label>
                  <select
                    value={form.iconBg}
                    onChange={(e) => setForm({ ...form, iconBg: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                  >
                    <option value="bg-gradient-to-br from-emerald-500 to-teal-800">Emerald to Teal</option>
                    <option value="bg-gradient-to-br from-sky-500 to-blue-800">Sky to Blue</option>
                    <option value="bg-gradient-to-br from-amber-500 to-orange-600">Amber to Orange</option>
                    <option value="bg-gradient-to-br from-violet-500 to-purple-800">Violet to Purple</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>
                  {saving ? "Menyimpan..." : editing ? "Perbarui" : "Simpan"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Batal
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminBarePajak;