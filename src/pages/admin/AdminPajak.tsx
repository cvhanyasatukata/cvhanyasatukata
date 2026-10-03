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

interface PajakItem {
  id: string;
  title: string;
  category: string;
  tax_type: string;
  period: string;
  amount: number;
  status: string;
  document_number: string;
  description: string;
  content: string;
  file_url: string;
  published: boolean;
  sort_order: number;
  is_active: boolean;
}

const AdminPajak: React.FC = () => {
  const [pajakList, setPajakList] = useState<PajakItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<PajakItem, 'id'>>({
    title: "",
    category: "Pajak Badan",
    tax_type: "Pajak Penghasilan",
    period: "2024",
    amount: 0,
    status: "Lunas",
    document_number: "",
    description: "",
    content: "",
    file_url: "",
    published: false,
    sort_order: 0,
    is_active: true,
  });

  // Load pajak from Supabase
  useEffect(() => {
    const loadPajak = async () => {
      try {
        const { data, error } = await supabase
          .from('pajak')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) throw error;
        setPajakList(data || []);
      } catch (error) {
        console.error("Error loading pajak:", error);
        showError("Gagal memuat daftar pajak");
      } finally {
        setLoading(false);
      }
    };

    loadPajak();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingId) {
        // Update existing
        const { error } = await supabase
          .from('pajak')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Data pajak berhasil diperbarui");
      } else {
        // Insert new
        const { error } = await supabase
          .from('pajak')
          .insert(formData);

        if (error) throw error;
        showSuccess("Data pajak berhasil ditambahkan");
      }

      setEditingId(null);
      setFormData({
        title: "",
        category: "Pajak Badan",
        tax_type: "Pajak Penghasilan",
        period: new Date().getFullYear().toString(),
        amount: 0,
        status: "Lunas",
        document_number: "",
        description: "",
        content: "",
        file_url: "",
        published: false,
        sort_order: 0,
        is_active: true,
      });
    } catch (error) {
      console.error("Error saving pajak:", error);
      showError("Gagal menyimpan data pajak");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (pajak: PajakItem) => {
    setEditingId(pajak.id);
    setFormData({
      title: pajak.title,
      category: pajak.category,
      tax_type: pajak.tax_type,
      period: pajak.period,
      amount: pajak.amount,
      status: pajak.status,
      document_number: pajak.document_number,
      description: pajak.description,
      content: pajak.content,
      file_url: pajak.file_url,
      published: pajak.published,
      sort_order: pajak.sort_order,
      is_active: pajak.is_active,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus data pajak ini?")) return;
    
    try {
      const { error } = await supabase
        .from('pajak')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Data pajak berhasil dihapus");
    } catch (error) {
      console.error("Error deleting pajak:", error);
      showError("Gagal menghapus data pajak");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: "Pajak Badan",
      tax_type: "Pajak Penghasilan",
      period: new Date().getFullYear().toString(),
      amount: 0,
      status: "Lunas",
      document_number: "",
      description: "",
      content: "",
      file_url: "",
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
            <p className="text-slate-600">Memuat daftar pajak...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Pajak"
        subtitle="Kelola data pajak yang ditampilkan di halaman publik"
        breadcrumb="ADMIN PAJAK"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Data Pajak</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Pajak publik</p>
            </div>
            <Button
              onClick={() => setEditingId("new")}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Data Pajak
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? (editingId === "new" ? "Tambah Data Pajak Baru" : "Edit Data Pajak") : "Form Data Pajak"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Masukkan judul"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <Input
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Contoh: Pajak Badan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Pajak</label>
                  <Input
                    value={formData.tax_type}
                    onChange={(e) => setFormData({ ...formData, tax_type: e.target.value })}
                    placeholder="Contoh: Pajak Penghasilan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Periode</label>
                  <Input
                    value={formData.period}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    placeholder="Contoh: 2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Jumlah (IDR)</label>
                  <Input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                    placeholder="Masukkan jumlah"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <Input
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    placeholder="Contoh: Lunas"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Dokumen</label>
                  <Input
                    value={formData.document_number}
                    onChange={(e) => setFormData({ ...formData, document_number: e.target.value })}
                    placeholder="Masukkan nomor dokumen"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">URL File</label>
                  <Input
                    value={formData.file_url}
                    onChange={(e) => setFormData({ ...formData, file_url: e.target.value })}
                    placeholder="Masukkan URL file"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Masukkan deskripsi"
                    rows={3}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Isi Lengkap</label>
                  <Textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Masukkan isi lengkap"
                    rows={5}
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Jenis Pajak</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Periode</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Jumlah</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urutan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {pajakList.map((pajak) => (
                    <tr key={pajak.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{pajak.title}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pajak.category}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pajak.tax_type}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pajak.period}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">Rp {pajak.amount.toLocaleString('id-ID')}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pajak.status}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pajak.sort_order}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className={`px-2 py-1 rounded-full text-xs ${pajak.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {pajak.is_active ? "Aktif" : "Tidak Aktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(pajak)}
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(pajak.id)}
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
            {pajakList.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                Belum ada data pajak. Klik "Tambah Data Pajak" untuk menambah data baru.
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Pajak publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminPajak;