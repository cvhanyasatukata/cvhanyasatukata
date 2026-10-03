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
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Service, 'id'>>({
    icon: "Building2",
    title: "",
    description: "",
    features: [],
    sort_order: 0,
    is_active: true,
  });
  const [featuresInput, setFeaturesInput] = useState("");

  // Load services from Supabase
  useEffect(() => {
    const loadServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) throw error;
        setServicesList(data || []);
      } catch (error) {
        console.error("Error loading services:", error);
        showError("Gagal memuat daftar layanan");
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const features = featuresInput
        .split("\n")
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const dataToSave = { ...formData, features };

      if (editingId) {
        // Update existing
        const { error } = await supabase
          .from('services')
          .update(dataToSave)
          .eq('id', editingId);

        if (error) throw error;
        showSuccess("Layanan berhasil diperbarui");
      } else {
        // Insert new
        const { error } = await supabase
          .from('services')
          .insert(dataToSave);

        if (error) throw error;
        showSuccess("Layanan berhasil ditambahkan");
      }

      setEditingId(null);
      setFormData({
        icon: "Building2",
        title: "",
        description: "",
        features: [],
        sort_order: 0,
        is_active: true,
      });
      setFeaturesInput("");
    } catch (error) {
      console.error("Error saving service:", error);
      showError("Gagal menyimpan layanan");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    setFormData({
      icon: service.icon,
      title: service.title,
      description: service.description,
      features: service.features,
      sort_order: service.sort_order,
      is_active: service.is_active,
    });
    setFeaturesInput(service.features.join("\n"));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus layanan ini?")) return;
    
    try {
      const { error } = await supabase
        .from('services')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showSuccess("Layanan berhasil dihapus");
    } catch (error) {
      console.error("Error deleting service:", error);
      showError("Gagal menghapus layanan");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      icon: "Building2",
      title: "",
      description: "",
      features: [],
      sort_order: 0,
      is_active: true,
    });
    setFeaturesInput("");
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat daftar layanan...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Layanan"
        subtitle="Kelola daftar layanan yang ditampilkan di halaman publik"
        breadcrumb="ADMIN LAYANAN"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Daftar Layanan</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Layanan publik</p>
            </div>
            <Button
              onClick={() => setEditingId("new")}
              className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Layanan
            </Button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                {editingId ? (editingId === "new" ? "Tambah Layanan Baru" : "Edit Layanan") : "Form Layanan"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Masukkan judul layanan"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Icon</label>
                  <Input
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Contoh: Building2"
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
                  <label className="block text-sm font-medium text-slate-700 mb-1">Fitur (satu per baris)</label>
                  <Textarea
                    value={featuresInput}
                    onChange={(e) => setFeaturesInput(e.target.value)}
                    placeholder="Kontak&#10;Email&#10;Telepon&#10;WhatsApp"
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Icon</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Judul</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Deskripsi</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fitur</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urutan</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {servicesList.map((service) => (
                    <tr key={service.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-600">{service.icon}</td>
                      <td className="px-6 py-4 text-sm text-slate-900">{service.title}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{service.description}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{service.features.length} fitur</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{service.sort_order}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className={`px-2 py-1 rounded-full text-xs ${service.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {service.is_active ? "Aktif" : "Tidak Aktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(service)}
                            className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(service.id)}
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
            {servicesList.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                Belum ada data layanan. Klik "Tambah Layanan" untuk menambah data baru.
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Layanan publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminServices;