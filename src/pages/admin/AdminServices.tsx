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

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  sort_order: number;
  is_active: boolean;
}

const AdminServices: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Service>>({});

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error("Error fetching services:", error);
      showError("Gagal memuat data layanan");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormData({ ...service });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleFieldChange = (field: keyof Service, value: string | number | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.title) {
      showError("Judul layanan wajib diisi");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const { error } = await supabase
          .from('services')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Layanan berhasil diperbarui");
      } else {
        const { error } = await supabase
          .from('services')
          .insert(formData);

        if (error) throw error;
        showSuccess("Layanan berhasil ditambahkan");
      }

      handleCancel();
      fetchServices();
    } catch (error) {
      console.error("Error saving service:", error);
      showError("Gagal menyimpan layanan");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus layanan ini?")) return;

    try {
      const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Layanan berhasil dihapus");
      fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
      showError("Gagal menghapus layanan");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat data layanan...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Layanan"
        subtitle="Tambah, edit, dan hapus layanan yang ditawarkan"
        breadcrumb="ADMIN LAYANAN"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Layanan</h2>
              <p className="text-sm text-slate-600 mt-1">Data layanan akan ditampilkan di halaman publik</p>
            </div>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({});
              }}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Layanan
            </Button>
          </div>

          {/* Add/Edit Form */}
          {(editingId || formData.title) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? "Edit Layanan" : "Tambah Layanan Baru"}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Icon</label>
                  <Input
                    value={formData.icon || ""}
                    onChange={(e) => handleFieldChange("icon", e.target.value)}
                    placeholder="Nama icon (misal: Building2)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title || ""}
                    onChange={(e) => handleFieldChange("title", e.target.value)}
                    placeholder="Judul layanan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                  <Textarea
                    value={formData.description || ""}
                    onChange={(e) => handleFieldChange("description", e.target.value)}
                    placeholder="Deskripsi layanan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Fitur (JSON Array)</label>
                  <Textarea
                    value={Array.isArray(formData.features) ? JSON.stringify(formData.features) : ""}
                    onChange={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value);
                        handleFieldChange("features", Array.isArray(parsed) ? parsed : []);
                      } catch {
                        handleFieldChange("features", []);
                      }
                    }}
                    placeholder='["Fitur 1", "Fitur 2"]'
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
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Aktif</label>
                  <input
                    type="checkbox"
                    checked={formData.is_active || false}
                    onChange={(e) => handleFieldChange("is_active", e.target.checked)}
                    className="h-4 w-4 text-sky-600"
                  />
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

          {/* Services List */}
          <div className="grid gap-6">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                      {/* Icon placeholder */}
                      <span className="text-xl">{service.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEdit(service)}
                            variant="outline"
                            size="sm"
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(service.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-slate-600 mb-2">{service.description}</p>
                      {service.features && service.features.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm font-medium text-slate-700 mb-1">Fitur:</p>
                          <ul className="list-disc list-inside text-slate-600">
                            {service.features.map((feature, index) => (
                              <li key={index}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="flex gap-4 text-sm text-slate-500 mt-2">
                        <span>Urutan: {service.sort_order}</span>
                        <span>Status: {service.is_active ? "Aktif" : "Tidak Aktif"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {services.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600">Belum ada layanan. Tambahkan layanan pertama Anda.</p>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminServices;
