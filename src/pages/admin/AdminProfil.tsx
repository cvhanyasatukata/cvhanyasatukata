"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Building2, Building, MapPin, Mail, Phone, Edit, Save, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { showSuccess, showError } from "@/utils/toast";
import { supabase } from "@/integrations/supabase/client";

interface ProfilData {
  nama_perusahaan: string;
  tagline: string;
  deskripsi: string;
  alamat: string;
  telepon: string;
  email: string;
  maps_link: string;
  logo_url: string;
}

const AdminProfil: React.FC = () => {
  const [profil, setProfil] = useState<ProfilData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<ProfilData | null>(null);

  // Load profil from Supabase
  useEffect(() => {
    const loadProfil = async () => {
      try {
        const { data, error } = await supabase
          .from('profil')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          // Default data
          const defaultData: ProfilData = {
            nama_perusahaan: "CV HANYA SATU KATA",
            tagline: "Solusi Terintegrasi Contractor & Leveransier",
            deskripsi: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
            alamat: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
            telepon: "+62 812-3456-7890",
            email: "hanyasatukata@gmail.com",
            maps_link: "",
            logo_url: "",
          };
          setProfil(defaultData);
          setFormData(defaultData);
          await supabase.from('profil').insert(defaultData);
        } else {
          setProfil(data);
          setFormData(data);
        }
      } catch (error) {
        console.error("Error loading profil:", error);
        showError("Gagal memuat informasi profil");
      } finally {
        setLoading(false);
      }
    };

    loadProfil();
  }, []);

  const handleSave = async () => {
    if (!formData) return;
    
    setSaving(true);
    try {
      // Get existing profil ID
      const { data: existingData } = await supabase
        .from('profil')
        .select('id')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (existingData) {
        // Update existing
        const { error } = await supabase
          .from('profil')
          .update(formData)
          .eq('id', existingData.id);

        if (error) throw error;
      } else {
        // Insert new
        const { error } = await supabase
          .from('profil')
          .insert(formData);

        if (error) throw error;
      }

      setProfil(formData);
      setEditing(false);
      showSuccess("Informasi profil berhasil disimpan");
    } catch (error) {
      console.error("Error saving profil info:", error);
      showError("Gagal menyimpan informasi profil");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(profil);
    setEditing(false);
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat informasi profil...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Profil"
        subtitle="Kelola informasi profil perusahaan yang ditampilkan di halaman publik"
        breadcrumb="ADMIN PROFIL"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Informasi Profil</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Profil publik</p>
            </div>
            <div className="flex gap-2">
              {editing ? (
                <>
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
                </>
              ) : (
                <Button
                  onClick={() => setEditing(true)}
                  className="bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {profil && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Nama Perusahaan</h3>
                  <Input
                    value={profil.nama_perusahaan}
                    onChange={(e) => setFormData({ ...formData, nama_perusahaan: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan nama perusahaan"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Tagline</h3>
                  <Input
                    value={profil.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan tagline"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Deskripsi</h3>
                  <Textarea
                    value={profil.deskripsi}
                    onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50 h-40"
                    placeholder="Masukkan deskripsi"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Alamat</h3>
                  <Input
                    value={profil.alamat}
                    onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan alamat"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Telepon</h3>
                  <Input
                    value={profil.telepon}
                    onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan telepon"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Email</h3>
                  <Input
                    value={profil.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan email"
                    type="email"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Maps Link</h3>
                  <Input
                    value={profil.maps_link}
                    onChange={(e) => setFormData({ ...formData, maps_link: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan link maps"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Logo URL</h3>
                  <Input
                    value={profil.logo_url}
                    onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-sky-50"
                    placeholder="Masukkan URL logo"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Profil publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminProfil;