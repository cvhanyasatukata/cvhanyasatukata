"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Plus, Edit, Save, X, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { showSuccess, showError } from "@/utils/toast";
import { supabase } from "@/integrations/supabase/client";

interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
  sort_order: number;
  is_active: boolean;
}

const AdminNews: React.FC = () => {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<NewsItem, 'id'>>({
    title: "",
    category: "Berita",
    date: new Date().toISOString().split('T')[0],
    author: "",
    excerpt: "",
    content: "",
    published: false,
    sort_order: 0,
    is_active: true,
  });

  // Load news from Supabase
  useEffect(() => {
    const loadNews = async () => {
      try {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) throw error;
        setNewsList(data || []);
      } catch (error) {
        console.error("Error loading news:", error);
        showError("Gagal memuat daftar berita");
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingId) {
        // Update existing
        const { error } = await supabase
          .from('news')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Berita berhasil diperbarui");
      } else {
        // Insert new
        const { error } = await supabase
          .from('news')
          .insert(formData);

        if (error) throw error;
        showSuccess("Berita berhasil ditambahkan");
      }

      setEditingId(null);
      setFormData({
        title: "",
        category: "Berita",
        date: new Date().toISOString().split('T')[0],
        author: "",
        excerpt: "",
        content: "",
        published: false,
        sort_order: 0,
        is_active: true,
      });
    } catch (error) {
      console.error("Error saving news:", error);
      showError("Gagal menyimpan berita");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (news: NewsItem) => {
    setEditingId(news.id);
    setFormData({
      title: news.title,
      category: news.category,
      date: news.date,
      author: news.author,
      excerpt: news.excerpt,
      content: news.content,
      published: news.published,
      sort_order: news.sort_order,
      is_active: news.is_active,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus berita ini?")) return;
    
    try {
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Berita berhasil dihapus");
    } catch (error) {
      console.error("Error deleting news:", error);
      showError("Gagal menghapus berita");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: "Berita",
      date: new Date().toISOString().split('T')[0],
      author: "",
      excerpt: "",
      content: "",
      published: false,
      sort_order: 0,
      is_active: true,
    });
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat daftar berita...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Berita"
        subtitle="Kelola daftar berita yang ditampilkan di halaman publik"
        breadcrumb="ADMIN BERITA"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Berita</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Berita publik</p>
            </div>
            <Button
              onClick={() => setEditingId("new")}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Berita
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? (editingId === "new" ? "Tambah Berita Baru" : "Edit Berita") : "Form Berita"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Masukkan judul berita"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <Input
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Contoh: Berita"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal</label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Penulis</label>
                  <Input
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Masukkan nama penulis"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ekstrak</label>
                  <Textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Masukkan ekstrak berita"
                    rows={3}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Isi Berita</label>
                  <Textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Masukkan isi berita lengkap"
                    rows={6}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="published"
                    checked={formData.published}
                    onCheckedChange={(checked) => setFormData({ ...formData, published: checked as boolean })}
                  />
                  <label htmlFor="published" className="text-sm font-medium text-slate-700">
                    Dipublikasikan
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked as boolean })}
                  />
                  <label htmlFor="isActive" className="text-sm font-medium text-slate-700">
                    Aktif
                  </label>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Menyimpan..." : editingId ? "Update" : "Simpan"}
                </Button>
                {editingId && (
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="border-slate-300 text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Batal
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Judul</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Kategori</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tanggal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Penulis</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urutan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {newsList.map((news) => (
                    <tr key={news.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{news.title}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{news.category}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{news.date}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{news.author}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{news.sort_order}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className={`px-2 py-1 rounded-full text-xs ${news.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {news.is_active ? "Aktif" : "Tidak Aktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(news)}
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(news.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {newsList.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                Belum ada data berita. Klik "Tambah Berita" untuk menambah data baru.
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Berita publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminNews;