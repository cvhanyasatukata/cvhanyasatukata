"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Plus, Edit, Save, X, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<NewsItem>>({});

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      console.error("Error fetching news:", error);
      showError("Gagal memuat data berita");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: NewsItem) => {
    setEditingId(item.id);
    setFormData({ ...item });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleFieldChange = (field: keyof NewsItem, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.title) {
      showError("Judul berita wajib diisi");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const { error } = await supabase
          .from('news')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Berita berhasil diperbarui");
      } else {
        const { error } = await supabase
          .from('news')
          .insert(formData);

        if (error) throw error;
        showSuccess("Berita berhasil ditambahkan");
      }

      handleCancel();
      fetchNews();
    } catch (error) {
      console.error("Error saving news:", error);
      showError("Gagal menyimpan berita");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus berita ini?")) return;

    try {
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Berita berhasil dihapus");
      fetchNews();
    } catch (error) {
      console.error("Error deleting news:", error);
      showError("Gagal menghapus berita");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat data berita...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Berita"
        subtitle="Tambah, edit, dan hapus berita/artikel"
        breadcrumb="ADMIN BERITA"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Berita</h2>
              <p className="text-sm text-slate-600 mt-1">Data berita akan ditampilkan di halaman publik</p>
            </div>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({});
              }}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Berita
            </Button>
          </div>

          {/* Add/Edit Form */}
          {(editingId || formData.title) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? "Edit Berita" : "Tambah Berita Baru"}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => handleFieldChange("title", e.target.value)}
                    placeholder="Judul berita"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <Input
                    value={formData.category || ""}
                    onChange={(e) => handleFieldChange("category", e.target.value)}
                    placeholder="Kategori (misal: Pengumuman)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal</label>
                  <Input
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) => handleFieldChange("date", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Penulis</label>
                  <Input
                    value={formData.author || ""}
                    onChange={(e) => handleFieldChange("author", e.target.value)}
                    placeholder="Nama penulis"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ringkasan</label>
                  <Textarea
                    value={formData.excerpt || ""}
                    onChange={(e) => handleFieldChange("excerpt", e.target.value)}
                    placeholder="Ringkasan berita"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Konten</label>
                  <Textarea
                    value={formData.content || ""}
                    onChange={(e) => handleFieldChange("content", e.target.value)}
                    placeholder="Konten lengkap berita"
                    rows={6}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Urutan</label>
                  <Input
                    type="number"
                    value={formData.sort_order || ""}
                    onChange={(e) => handleFieldChange("sort_order", parseInt(e.target.value) || 0)}
                    placeholder="Urutan tampilan"
                  />
                </div>
                <div className="flex gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Publikasi</label>
                    <input
                      type="checkbox"
                      checked={formData.published || false}
                      onChange={(e) => handleFieldChange("published", e.target.checked)}
                      className="h-4 w-4 text-sky-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Aktif</label>
                    <input
                      type="checkbox"
                      checked={formData.is_active || false}
                      onChange={(e) => handleFieldChange("is_active", e.target.checked)}
                      className="h-4 w-4 text-sky-600"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? "Menyimpan..." : "Simpan"}
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="border-slate-300 text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Batal
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* News List */}
          <div className="grid gap-6">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-500">
                        Kategori: {item.category} | Tanggal: {item.date} | Penulis: {item.author}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleEdit(item)}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDelete(item.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-2">{item.excerpt}</p>
                  <div className="flex gap-4 text-sm text-slate-500">
                    <span>Status: {item.published ? "Publik" : "Draft"}</span>
                    <span>Aktif: {item.is_active ? "Ya" : "Tidak"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {news.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600">Belum ada berita. Tambahkan berita pertama Anda.</p>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminNews;
