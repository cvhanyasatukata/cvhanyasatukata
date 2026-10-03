"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Plus, Edit, Save, X, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showSuccess, showError } from "@/utils/toast";
import { supabase } from "@/integrations/supabase/client";

interface Proyek {
  id: string;
  judul: string;
  deskripsi: string;
  lokasi: string;
  tahun: number;
  gambar_url: string;
  kategori: string;
  status: string;
  urutan: number;
}

const AdminProyek: React.FC = () => {
  const [proyekList, setProyekList] = useState<Proyek[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Proyek, 'id'>>({
    judul: "",
    deskripsi: "",
    lokasi: "",
    tahun: new Date().getFullYear(),
    gambar_url: "",
    kategori: "",
    status: "selesai",
    urutan: 0,
  });

  // Load proyek from Supabase
  useEffect(() => {
    const loadProyek = async () => {
      try {
        const { data, error } = await supabase
          .from('proyek')
          .select('*')
          .order('urutan', { ascending: true });

        if (error) throw error;
        setProyekList(data || []);
      } catch (error) {
        console.error("Error loading proyek:", error);
        showError("Gagal memuat daftar proyek");
      } finally {
        setLoading(false);
      }
    };

    loadProyek();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingId) {
        // Update existing
        const { error } = await supabase
          .from('proyek')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Proyek berhasil diperbarui");
      } else {
        // Insert new
        const { error } = await supabase
          .from('proyek')
          .insert(formData);

        if (error) throw error;
        showSuccess("Proyek berhasil ditambahkan");
      }

      setEditingId(null);
      setFormData({
        judul: "",
        deskripsi: "",
        lokasi: "",
        tahun: new Date().getFullYear(),
        gambar_url: "",
        kategori: "",
        status: "selesai",
        urutan: 0,
      });
    } catch (error) {
      console.error("Error saving proyek:", error);
      showError("Gagal menyimpan proyek");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (proyek: Proyek) => {
    setEditingId(proyek.id);
    setFormData({
      judul: proyek.judul,
      deskripsi: proyek.deskripsi,
      lokasi: proyek.lokasi,
      tahun: proyek.tahun,
      gambar_url: proyek.gambar_url,
      kategori: proyek.kategori,
      status: proyek.status,
      urutan: proyek.urutan,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus proyek ini?")) return;
    
    try {
      const { error } = await supabase
        .from('proyek')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Proyek berhasil dihapus");
    } catch (error) {
      console.error("Error deleting proyek:", error);
      showError("Gagal menghapus proyek");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      judul: "",
      deskripsi: "",
      lokasi: "",
      tahun: new Date().getFullYear(),
      gambar_url: "",
      kategori: "",
      status: "selesai",
      urutan: 0,
    });
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat daftar proyek...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Proyek"
        subtitle="Kelola daftar proyek yang ditampilkan di halaman publik"
        breadcrumb="ADMIN PROYEK"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Proyek</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Proyek publik</p>
            </div>
            <Button
              onClick={() => setEditingId("new")}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Proyek
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? (editingId === "new" ? "Tambah Proyek Baru" : "Edit Proyek") : "Form Proyek"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.judul}
                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                    placeholder="Masukkan judul proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <Input
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    placeholder="Masukkan kategori"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                  <Input
                    value={formData.lokasi}
                    onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
                    placeholder="Masukkan lokasi"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tahun</label>
                  <Input
                    type="number"
                    value={formData.tahun}
                    onChange={(e) => setFormData({ ...formData, tahun: parseInt(e.target.value) })}
                    placeholder="Masukkan tahun"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <Input
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    placeholder="Masukkan status"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Urutan</label>
                  <Input
                    type="number"
                    value={formData.urutan}
                    onChange={(e) => setFormData({ ...formData, urutan: parseInt(e.target.value) })}
                    placeholder="Masukkan urutan"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Gambar URL</label>
                  <Input
                    value={formData.gambar_url}
                    onChange={(e) => setFormData({ ...formData, gambar_url: e.target.value })}
                    placeholder="Masukkan URL gambar"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                  <Textarea
                    value={formData.deskripsi}
                    onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                    placeholder="Masukkan deskripsi"
                    rows={4}
                  />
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Lokasi</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tahun</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urutan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {proyekList.map((proyek) => (
                    <tr key={proyek.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{proyek.judul}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{proyek.kategori}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{proyek.lokasi}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{proyek.tahun}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{proyek.status}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{proyek.urutan}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(proyek)}
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(proyek.id)}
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
            {proyekList.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                Belum ada data proyek. Klik "Tambah Proyek" untuk menambah data baru.
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Proyek publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminProyek;