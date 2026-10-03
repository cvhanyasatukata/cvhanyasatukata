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

const AdminKarir: React.FC = () => {
  const [jobs, setJobs] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<JobPosition>>({});

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('job_positions')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      showError("Gagal memuat data karir");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (job: JobPosition) => {
    setEditingId(job.id);
    setFormData({ ...job });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleFieldChange = (field: keyof JobPosition, value: string | number | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.title || !formData.slug) {
      showError("Judul dan slug wajib diisi");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const { error } = await supabase
          .from('job_positions')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Lowongan berhasil diperbarui");
      } else {
        const { error } = await supabase
          .from('job_positions')
          .insert(formData);

        if (error) throw error;
        showSuccess("Lowongan berhasil ditambahkan");
      }

      handleCancel();
      fetchJobs();
    } catch (error) {
      console.error("Error saving job:", error);
      showError("Gagal menyimpan lowongan");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus lowongan ini?")) return;

    try {
      const { error } = await supabase
        .from('job_positions')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Lowongan berhasil dihapus");
      fetchJobs();
    } catch (error) {
      console.error("Error deleting job:", error);
      showError("Gagal menghapus lowongan");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat data karir...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Karir"
        subtitle="Kelola lowongan pekerjaan yang tersedia"
        breadcrumb="ADMIN KARIR"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Lowongan Karir</h2>
              <p className="text-sm text-slate-600 mt-1">Data lowongan akan ditampilkan di halaman publik</p>
            </div>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({});
              }}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Lowongan
            </Button>
          </div>

          {/* Add/Edit Form */}
          {(editingId || formData.title) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? "Edit Lowongan" : "Tambah Lowongan Baru"}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Slug</label>
                  <Input
                    value={formData.slug || ""}
                    onChange={(e) => handleFieldChange("slug", e.target.value)}
                    placeholder="Slug (misal: frontend-developer)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => handleFieldChange("title", e.target.value)}
                    placeholder="Judul posisi"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipe</label>
                  <select
                    value={formData.type || "Full Time"}
                    onChange={(e) => handleFieldChange("type", e.target.value)}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                  <Input
                    value={formData.location || ""}
                    onChange={(e) => handleFieldChange("location", e.target.value)}
                    placeholder="Lokasi kerja"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                  <Textarea
                    value={formData.description || ""}
                    onChange={(e) => handleFieldChange("description", e.target.value)}
                    placeholder="Deskripsi pekerjaan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Persyaratan (JSON Array)</label>
                  <Textarea
                    value={Array.isArray(formData.requirements) ? JSON.stringify(formData.requirements) : ""}
                    onChange={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value);
                        handleFieldChange("requirements", Array.isArray(parsed) ? parsed : []);
                      } catch {
                        handleFieldChange("requirements", []);
                      }
                    }}
                    placeholder='["Minimal SMA/SMK", "Pengalaman 2 tahun"]'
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
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tersedia</label>
                    <input
                      type="checkbox"
                      checked={formData.available || false}
                      onChange={(e) => handleFieldChange("available", e.target.checked)}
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

          {/* Jobs List */}
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                      <p className="text-sm text-slate-500">Slug: {job.slug}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleEdit(job)}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDelete(job.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-slate-500 mt-2">
                    <span>Tipe: {job.type}</span>
                    <span>Lokasi: {job.location}</span>
                    <span>Status: {job.available ? "Tersedia" : "Tidak Tersedia"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {jobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600">Belum ada lowongan. Tambahkan lowongan pertama Anda.</p>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminKarir;
