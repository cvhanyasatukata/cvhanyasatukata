"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Edit, Save, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showSuccess, showError } from "@/utils/toast";
import { supabase } from "@/integrations/supabase/client";

interface HomeContent {
  hero_badge: string;
  hero_title1: string;
  hero_title2: string;
  hero_title3: string;
  hero_desc: string;
  hero_bg_image: string;
  about_badge: string;
  about_heading: string;
  about_paragraph: string;
  about_image_url: string;
  about_badge_text: string;
  about_badge_sub: string;
  about_features: string[];
  maps_embed_url: string;
  maps_link: string;
  location_name: string;
  location_city: string;
  header_email: string;
  header_postal_code: string;
  header_working_hours: string;
  footer_brand_desc: string;
  footer_layanan_utama: string[];
  footer_address: string;
  footer_social_ig: string;
  footer_social_tiktok: string;
}

const AdminHome: React.FC = () => {
  const [homeContent, setHomeContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<HomeContent | null>(null);

  // Load home content from Supabase
  useEffect(() => {
    const loadHomeContent = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          // Default data
          const defaultData: HomeContent = {
            hero_badge: "MEMBANGUN DENGAN KOMITMEN",
            hero_title1: "KUALITAS.",
            hero_title2: "INTEGRITAS.",
            hero_title3: "CV HANYA SATU KATA.",
            hero_desc: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
            hero_bg_image: "/images/hero-background.png",
            about_badge: "PROFIL PERUSAHAAN",
            about_heading: "CV HANYA SATU KATA: Solusi Terintegrasi Contractor & Leveransier",
            about_paragraph: "CV HANYA SATU KATA beroperasi sebagai kontraktor umum (general contractor) dan leveransier terkemuka yang menyediakan jasa konstruksi terpadu dan penyediaan pasokan material proyek secara tepat waktu.",
            about_image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
            about_badge_text: "Terpercaya",
            about_badge_sub: "Komitmen Kualitas Konstruksi & Pasokan Leveransier",
            about_features: [
              "Penyedia Jasa Konstruksi & Leveransier",
              "Suplai Material & Alat Berat Terlengkap",
              "Standar Mutu & Keselamatan K3 Ketat",
              "Tim Ahli & Tenaga Kerja Terlatih",
              "Jaminan Ketepatan Waktu & Anggaran",
            ],
            maps_embed_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890",
            maps_link: "https://maps.app.goo.gl/KrjugLTQ99t8xb6e7",
            location_name: "CV HANYA SATU KATA",
            location_city: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
            header_email: "hanyasatukata@gmail.com",
            header_postal_code: "23320",
            header_working_hours: "Senin - Sabtu: 08.00 - 17.30",
            footer_brand_desc: "Perusahaan General Contractor & Leveransier Suplai Material dan Alat Berat terpercaya di Indonesia.",
            footer_layanan_utama: [
              "Kontraktor Gedung",
              "Pekerjaan Sipil",
              "Rancang dan Bangun",
              "Program Magang",
            ],
            footer_address: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
            footer_social_ig: "https://instagram.com/cvhanyasatukata",
            footer_social_tiktok: "https://tiktok.com/@cv.hanyasatukata",
          };
          setHomeContent(defaultData);
          setFormData(defaultData);
          await supabase.from('home_content').insert(defaultData);
        } else {
          setHomeContent(data);
          setFormData(data);
        }
      } catch (error) {
        console.error("Error loading home content:", error);
        showError("Gagal memuat konten home");
      } finally {
        setLoading(false);
      }
    };

    loadHomeContent();
  }, []);

  const handleSave = async () => {
    if (!formData) return;
    
    setSaving(true);
    try {
      // Get existing home content ID
      const { data: existingData } = await supabase
        .from('home_content')
        .select('id')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (existingData) {
        // Update existing
        const { error } = await supabase
          .from('home_content')
          .update(formData)
          .eq('id', existingData.id);

        if (error) throw error;
      } else {
        // Insert new
        const { error } = await supabase
          .from('home_content')
          .insert(formData);

        if (error) throw error;
      }

      setHomeContent(formData);
      setEditing(false);
      showSuccess("Konten home berhasil disimpan");
    } catch (error) {
      console.error("Error saving home content:", error);
      showError("Gagal menyimpan konten home");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(homeContent);
    setEditing(false);
  };

  const handleFieldChange = (field: keyof HomeContent, value: string) => {
    if (!formData) return;
    setFormData({ ...formData, [field]: value });
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat konten home...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Home"
        subtitle="Kelola konten homepage yang ditampilkan di halaman publik"
        breadcrumb="ADMIN HOME"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Konten Home</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Home publik</p>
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
            {homeContent && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Badge</h3>
                  <Input value={formData?.hero_badge || ""} onChange={(e) => handleFieldChange("hero_badge", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Title 1</h3>
                  <Input value={formData?.hero_title1 || ""} onChange={(e) => handleFieldChange("hero_title1", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Title 2</h3>
                  <Input value={formData?.hero_title2 || ""} onChange={(e) => handleFieldChange("hero_title2", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Title 3</h3>
                  <Input value={formData?.hero_title3 || ""} onChange={(e) => handleFieldChange("hero_title3", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Description</h3>
                  <Textarea value={formData?.hero_desc || ""} onChange={(e) => handleFieldChange("hero_desc", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Hero Background Image</h3>
                  <Input value={formData?.hero_bg_image || ""} onChange={(e) => handleFieldChange("hero_bg_image", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">About Badge</h3>
                  <Input value={formData?.about_badge || ""} onChange={(e) => handleFieldChange("about_badge", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">About Heading</h3>
                  <Input value={formData?.about_heading || ""} onChange={(e) => handleFieldChange("about_heading", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">About Paragraph</h3>
                  <Textarea value={formData?.about_paragraph || ""} onChange={(e) => handleFieldChange("about_paragraph", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">About Image URL</h3>
                  <Input value={formData?.about_image_url || ""} onChange={(e) => handleFieldChange("about_image_url", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Maps Embed URL</h3>
                  <Input value={formData?.maps_embed_url || ""} onChange={(e) => handleFieldChange("maps_embed_url", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Maps Link</h3>
                  <Input value={formData?.maps_link || ""} onChange={(e) => handleFieldChange("maps_link", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Location Name</h3>
                  <Input value={formData?.location_name || ""} onChange={(e) => handleFieldChange("location_name", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Location City</h3>
                  <Input value={formData?.location_city || ""} onChange={(e) => handleFieldChange("location_city", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Header Email</h3>
                  <Input value={formData?.header_email || ""} onChange={(e) => handleFieldChange("header_email", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Header Working Hours</h3>
                  <Input value={formData?.header_working_hours || ""} onChange={(e) => handleFieldChange("header_working_hours", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Footer Brand Description</h3>
                  <Textarea value={formData?.footer_brand_desc || ""} onChange={(e) => handleFieldChange("footer_brand_desc", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Footer Address</h3>
                  <Input value={formData?.footer_address || ""} onChange={(e) => handleFieldChange("footer_address", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Footer Social IG</h3>
                  <Input value={formData?.footer_social_ig || ""} onChange={(e) => handleFieldChange("footer_social_ig", e.target.value)} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Footer Social Tiktok</h3>
                  <Input value={formData?.footer_social_tiktok || ""} onChange={(e) => handleFieldChange("footer_social_tiktok", e.target.value)} />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Home publik. 
              Data disimpan di Supabase database untuk sinkronisasi real-time.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminHome;