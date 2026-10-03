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
import { Project } from "@/types/project";

const AdminProyek: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({});

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('proyek')
        .select('*')
        .order('urutan', { ascending: true });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error("Error fetching projects:", error);
      showError("Gagal memuat data proyek");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData({ ...project });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleFieldChange = (field: keyof Project, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.title || !formData.gambar_url) {
      showError("Judul dan gambar URL wajib diisi");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const { error } = await supabase
          .from('proyek')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Proyek berhasil diperbarui");
      } else {
        const { error } = await supabase
          .from('proyek')
          .insert(formData);

        if (error) throw error;
        showSuccess("Proyek berhasil ditambahkan");
      }

      handleCancel();
      fetchProjects();
    } catch (error) {
      console.error("Error saving project:", error);
      showError("Gagal menyimpan proyek");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus proyek ini?")) return;

    try {
      const { error } = await supabase
        .from('proyek')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Proyek berhasil dihapus");
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
      showError("Gagal menghapus proyek");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat data proyek...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Proyek"
        subtitle="Tambah, edit, dan hapus portofolio proyek CV Hanya Satu Kata"
        breadcrumb="ADMIN PROYEK"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Portofolio Proyek</h2>
              <p className="text-sm text-slate-600 mt-1">Data proyek akan ditampilkan di halaman publik</p>
            </div>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({});
              }}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Proyek
            </Button>
          </div>

          {/* Add/Edit Form */}
          {(editingId || formData.title) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? "Edit Proyek" : "Tambah Proyek Baru"}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => handleFieldChange("title", e.target.value)}
                    placeholder="Judul proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                  <Textarea
                    value={formData.deskripsi || ""}
                    onChange={(e) => handleFieldChange("deskripsi", e.target.value)}
                    placeholder="Deskripsi proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                  <Input
                    value={formData.lokasi || ""}
                    onChange={(e) => handleFieldChange("lokasi", e.target.value)}
                    placeholder="Lokasi proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tahun</label>
                  <Input
                    type="number"
                    value={formData.tahun || ""}
                    onChange={(e) => handleFieldChange("tahun", parseInt(e.target.value) || 0)}
                    placeholder="Tahun penyelesaian"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">URL Gambar</label>
                  <Input
                    value={formData.gambar_url || ""}
                    onChange={(e) => handleFieldChange("gambar_url", e.target.value)}
                    placeholder="URL gambar proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <Input
                    value={formData.kategori || ""}
                    onChange={(e) => handleFieldChange("kategori", e.target.value)}
                    placeholder="Kategori proyek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={formData.status || "selesai"}
                    onChange={(e) => handleFieldChange("status", e.target.value)}
                    className="w-full border border-slate-300 rounded-md px-3 py-2"
                  >
                    <option value="selesai">Selesai</option>
                    <option value="berjalan">Berjalan</option>
                  </select>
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

          {/* Projects List */}
          <div className="grid gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex gap-4">
                    {project.gambar_url && (
                      <img
                        src={project.gambar_url}
                        alt={project.judul}
                        className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-slate-900">{project.judul}</h3>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEdit(project)}
                            variant="outline"
                            size="sm"
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(project.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-slate-600 mb-2">{project.deskripsi}</p>
                      <div className="flex gap-4 text-sm text-slate-500">
                        <span>Lokasi: {project.lokasi}</span>
                        <span>Tahun: {project.tahun}</span>
                        <span>Kategori: {project.kategori}</span>
                        <span>Status: {project.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600">Belum ada proyek. Tambahkan proyek pertama Anda.</p>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminProyek;
