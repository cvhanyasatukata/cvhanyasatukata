"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { Newspaper, Plus, Edit2, Trash2, Eye, Save, X, RotateCcw, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataStore, useSupabaseData, NewsItem } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";

const AdminNews: React.FC = () => {
  const { data: news, loading, refresh } = useSupabaseData<NewsItem>(() => dataStore.getNews(), ["news"]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<NewsItem, "id"> & { id?: string }>({
    title: "",
    category: "Pengumuman",
    date: new Date().toISOString().split("T")[0],
    author: "Admin HSK",
    excerpt: "",
    content: "",
    published: true,
  });

  const startCreate = () => {
    setForm({ title: "", category: "Pengumuman", date: new Date().toISOString().split("T")[0], author: "Admin HSK", excerpt: "", content: "", published: true });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (id: string) => {
    const n = news.find((x) => x.id === id);
    if (!n) return;
    setForm({ ...n });
    setEditing(id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showError("Judul berita wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const payload: NewsItem = {
        id: editing || crypto.randomUUID(),
        title: form.title,
        category: form.category,
        date: form.date,
        author: form.author,
        excerpt: form.excerpt,
        content: form.content,
        published: form.published,
      };
      await dataStore.upsertNews(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Berita diperbarui" : "Berita ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus berita ini?")) return;
    try {
      await dataStore.deleteNews(id);
      await refresh();
      showSuccess("Berita dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const togglePublished = async (id: string) => {
    try {
      const n = news.find((x) => x.id === id);
      if (!n) return;
      await dataStore.upsertNews({ ...n, published: !n.published });
      await refresh();
      showSuccess("Status publikasi diubah");
    } catch (err) {
      showError("Gagal update: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal?")) return;
    try {
      await dataStore.resetNews();
      await refresh();
      showSuccess("Data berita direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Berita & Pengumuman</h2>
            <p className="text-sm text-slate-500">
              Total: {news.length} berita · Dipublikasikan: {news.filter((n) => n.published).length} · Tersimpan di Supabase
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleReset} variant="outline" className="border-slate-300">
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button onClick={startCreate} className="bg-sky-600 hover:bg-sky-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Berita
            </Button>
          </div>
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start gap-3">
          <Newspaper className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-sky-900">Sinkronisasi Cloud</p>
            <p className="text-xs text-sky-700 mt-0.5">
              Berita yang dipublikasikan tampil di <a href="/news" target="_blank" rel="noreferrer" className="underline font-medium">/news</a>.
            </p>
          </div>
        </div>

        {showForm && (
          <div className="bg-white border border-sky-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900">{editing ? "Edit Berita" : "Berita Baru"}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Judul Berita *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Cth: Pelaksanaan Proyek Baru" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Kategori</Label>
                  <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Pengumuman" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Tanggal</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase">Penulis</Label>
                  <Input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Admin HSK" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Ringkasan (Excerpt)</Label>
                <Input value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Ringkasan singkat (opsional)" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Konten</Label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={5}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Isi berita lengkap..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase flex items-center gap-2">
                  <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="w-4 h-4" />
                  Publikasikan (tampil di website)
                </Label>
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
          {loading && news.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">Memuat data dari Supabase...</div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Judul</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Kategori</th>
                  <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {news.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-slate-900">{n.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{n.date} · {n.author}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">{n.category}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${n.published ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                        {n.published ? "Dipublikasikan" : "Draft"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => togglePublished(n.id)} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Toggle Publikasi">
                          <Power className="w-4 h-4" />
                        </button>
                        <a href="/news" target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Lihat di Website">
                          <Eye className="w-4 h-4" />
                        </a>
                        <button onClick={() => startEdit(n.id)} className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(n.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {news.length === 0 && !loading && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-sm text-slate-500">
                      Belum ada berita. Klik "Tambah Berita" untuk membuat.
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

export default AdminNews;
