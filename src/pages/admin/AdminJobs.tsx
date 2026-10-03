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

interface JobPosition {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  available: boolean;
  sort_order: number;
  is_active: boolean;
}

const AdminJobs: React.FC = () => {
  const [jobsList, setJobsList] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<JobPosition, 'id'>>({
    slug: "",
    title: "",
    type: "Full Time",
    location: "Banda Aceh",
    description: "",
    requirements: [],
    available: false,
    sort_order: 0,
    is_active: true,
  });
  const [requirementsInput, setRequirementsInput] = useState("");

  // Load jobs from Supabase
  useEffect(() => {
    const loadJobs = async () => {
      try {
        const { data, error } = await supabase
          .from('job_positions')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) throw error;
        setJobsList(data || []);
      } catch (error) {
        console.error("Error loading jobs:", error);
        showError("Gagal memuat daftar lowongan");
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const requirements = requirementsInput
        .split("\n")
        .map((r) => r.trim())
        .filter((r) => r.length > 0);

      const dataToSave = { ...formData, requirements };

      if (editingId) {
        // Update existing
        const { error } = await supabase
          .from('job_positions')
          .update(dataToSave)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Lowongan berhasil diperbarui");
      } else {
        // Insert new
        const { error } = await supabase
          .from('job_positions')
          .insert(dataToSave);

        if (error) throw error;
        showSuccess("Lowongan berhasil ditambahkan");
      }

      setEditingId(null);
      setFormData({
        slug: "",
        title: "",
        type: "Full Time",
        location: "Banda Aceh",
        description: "",
        requirements: [],
        available: false,
        sort_order: 0,
        is_active: true,
      });
      setRequirementsInput("");
    } catch (error) {
      console.error("Error saving job:", error);
      showError("Gagal menyimpan lowongan");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (job: JobPosition) => {
    setEditingId(job.id);
    setFormData({
      slug: job.slug,
      title: job.title,
      type: job.type,
      location: job.location,
      description: job.description,
      requirements: job.requirements,
      available: job.available,
      sort_order: job.sort_order,
      is_active: job.is_active,
    });
    setRequirementsInput(job.requirements.join("\n"));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus lowongan ini?")) return;
    
    try {
      const { error } = await supabase
        .from('job_positions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Lowongan berhasil dihapus");
    } catch (error) {
      console.error("Error deleting job:", error);
      showError("Gagal menghapus lowongan");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      slug: "",
      title: "",
      type: "Full Time",
      location: "Banda Aceh",
      description: "",
      requirements: [],
      available: false,
      sort_order: 0,
      is_active: true,
    });
    setRequirementsInput("");
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat daftar lowongan...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Karir"
        subtitle="Kelola daftar lowongan kerja yang ditampilkan di halaman publik"
        breadcrumb="ADMIN KARIR"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Lowongan</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Karir publik</p>
            </div>
            <Button
              onClick={() => setEditingId("new")}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Lowongan
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? (editingId === "new" ? "Tambah Lowongan Baru" : "Edit Lowongan") : "Form Lowongan"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Masukkan judul lowongan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Slug</label>
                  <Input
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="Masukkan slug"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipe</label>
                  <Input
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    placeholder="Contoh: Full Time"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Masukkan lokasi"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Urutan</label>
                  <Input
                    type="number"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) })}
                    placeholder="Masukkan urutan"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="available"
                    checked={formData.available}
                    onCheckedChange={(checked) => setFormData({ ...formData, available: checked as boolean })}
                  />
                  <label htmlFor="available" className="text-sm font-medium text-slate-700">
                    Tersedia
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
                  <label className="block text-sm font-medium text-slate-700 mb-1">Persyaratan (satu per baris)</label>
                  <Textarea
                    value={requirementsInput}
                    onChange={(e) => setRequirementsInput(e.target.value)}
                    placeholder="Pendidikan minimal SMA&#10;Pengalaman minimal 1 tahun&#10;Mampu bekerja dalam tim"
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipe</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Lokasi</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Persyaratan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urutan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {jobsList.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900">{job.title}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.type}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.location}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.requirements.length} persyaratan</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.sort_order}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className={`px-2 py-1 rounded-full text-xs ${job.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {job.is_active ? "Aktif" : "Tidak Aktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(job)}
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(job.id)}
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
            {jobsList.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                Belum ada data lowongan. Klik "Tambah Lowongan" untuk menambah data baru.
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Karir publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminJobs;