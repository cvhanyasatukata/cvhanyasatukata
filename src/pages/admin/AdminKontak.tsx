"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Mail, Phone, Clock, Edit, Save, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showSuccess, showError } from "@/utils/toast";
import { supabase } from "@/integrations/supabase/client";

interface ContactInfo {
  alamat: string[];
  email: string[];
  telepon: string[];
  jamOperasional: string[];
}

const defaultContactInfo: ContactInfo = {
  alamat: [
    "Jalan Kampus UNIDA Nomor 16",
    "Gampong Lamteumen Timur",
    "Kecamatan Jaya Baru",
    "Kota Banda Aceh, Aceh 23320"
  ],
  email: ["hanyasatukata@gmail.com"],
  telepon: ["+62 812-3456-7890", "+62 813-9876-5432"],
  jamOperasional: [
    "Senin - Jumat: 08.00 - 17.00 WIB",
    "Sabtu: 08.00 - 13.00 WIB",
    "Minggu & Hari Libur: Tutup"
  ]
};

const AdminKontak: React.FC = () => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<ContactInfo | null>(null);

  // Load contact info from Supabase
  useEffect(() => {
    const loadContactInfo = async () => {
      try {
        const { data, error } = await supabase
          .from("kontak")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          // If no data, create default
          await supabase.from("kontak").insert(defaultContactInfo);
          setContactInfo(defaultContactInfo);
          setFormData(defaultContactInfo);
        } else {
          const parsedData: ContactInfo = {
            alamat: data.alamat || defaultContactInfo.alamat,
            email: data.email || defaultContactInfo.email,
            telepon: data.telepon || defaultContactInfo.telepon,
            jamOperasional: data.jam_operasional || defaultContactInfo.jamOperasional
          };
          setContactInfo(parsedData);
          setFormData(parsedData);
        }
      } catch (error) {
        console.error("Error loading contact info:", error);
        showError("Gagal memuat informasi kontak");
        setContactInfo(defaultContactInfo);
        setFormData(defaultContactInfo);
      } finally {
        setLoading(false);
      }
    };

    loadContactInfo();
  }, []);

  const handleSave = async () => {
    if (!formData) return;

    setSaving(true);
    try {
      // Check if kontak row exists
      const { data: existingData } = await supabase
        .from("kontak")
        .select("id")
        .limit(1)
        .single();

      const contactData = {
        alamat: formData.alamat,
        email: formData.email,
        telepon: formData.telepon,
        jam_operasional: formData.jamOperasional
      };

      if (existingData) {
        // Update existing
        await supabase.from("kontak").update(contactData).eq("id", existingData.id);
      } else {
        // Insert new
        await supabase.from("kontak").insert(contactData);
      }

      setContactInfo(formData);
      setEditing(false);
      showSuccess("Informasi kontak berhasil disimpan");

      // Reload after a short delay to get fresh data from Supabase
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      console.error("Error saving contact info:", error);
      showError("Gagal menyimpan informasi kontak");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(contactInfo);
    setEditing(false);
  };

  const handleFieldChange = (field: keyof ContactInfo, index: number, value: string) => {
    if (!formData) return;

    const updatedData = { ...formData };
    updatedData[field] = [...updatedData[field]];
    updatedData[field][index] = value;
    setFormData(updatedData);
  };

  const addField = (field: keyof ContactInfo) => {
    if (!formData) return;

    const updatedData = { ...formData };
    updatedData[field] = [...updatedData[field], ""];
    setFormData(updatedData);
  };

  const removeField = (field: keyof ContactInfo, index: number) => {
    if (!formData) return;

    const updatedData = { ...formData };
    updatedData[field] = updatedData[field].filter((_, i) => i !== index);
    setFormData(updatedData);
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
            <p className="text-slate-600">Memuat informasi kontak...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Kelola Kontak"
        subtitle="Kelola informasi kontak yang ditampilkan di halaman publik"
        breadcrumb="ADMIN KONTAK"
      />

      <section className="py-8 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Informasi Kontak</h2>
              <p className="text-sm text-slate-600 mt-1">Data ini akan ditampilkan di halaman Kontak publik</p>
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
            {contactInfo && (
              <div className="divide-y divide-slate-200">
                {/* Alamat */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-sky-600" />
                    Alamat Kantor
                  </h3>
                  {editing ? (
                    <div className="space-y-2">
                      {formData?.alamat.map((item, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={item}
                            onChange={(e) => handleFieldChange("alamat", index, e.target.value)}
                            className="flex-1"
                            placeholder="Masukkan alamat"
                          />
                          <Button
                            onClick={() => removeField("alamat", index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        onClick={() => addField("alamat")}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        + Tambah Alamat
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {contactInfo.alamat.map((item, index) => (
                        <p key={index} className="text-slate-600">• {item}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-sky-600" />
                    Email
                  </h3>
                  {editing ? (
                    <div className="space-y-2">
                      {formData?.email.map((item, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={item}
                            onChange={(e) => handleFieldChange("email", index, e.target.value)}
                            className="flex-1"
                            placeholder="Masukkan email"
                            type="email"
                          />
                          <Button
                            onClick={() => removeField("email", index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        onClick={() => addField("email")}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        + Tambah Email
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {contactInfo.email.map((item, index) => (
                        <p key={index} className="text-slate-600">• {item}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Telepon */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-sky-600" />
                    Telepon / WhatsApp
                  </h3>
                  {editing ? (
                    <div className="space-y-2">
                      {formData?.telepon.map((item, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={item}
                            onChange={(e) => handleFieldChange("telepon", index, e.target.value)}
                            className="flex-1"
                            placeholder="Masukkan nomor telepon"
                          />
                          <Button
                            onClick={() => removeField("telepon", index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        onClick={() => addField("telepon")}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        + Tambah Telepon
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {contactInfo.telepon.map((item, index) => (
                        <p key={index} className="text-slate-600">• {item}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Jam Operasional */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-sky-600" />
                    Jam Operasional
                  </h3>
                  {editing ? (
                    <div className="space-y-2">
                      {formData?.jamOperasional.map((item, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={item}
                            onChange={(e) => handleFieldChange("jamOperasional", index, e.target.value)}
                            className="flex-1"
                            placeholder="Masukkan jam operasional"
                          />
                          <Button
                            onClick={() => removeField("jamOperasional", index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        onClick={() => addField("jamOperasional")}
                        variant="outline"
                        size="sm"
                        className="text-sky-600 hover:text-sky-700 hover:bg-sky-50"
                      >
                        + Tambah Jam Operasional
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {contactInfo.jamOperasional.map((item, index) => (
                        <p key={index} className="text-slate-600">• {item}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Catatan:</strong> Perubahan yang Anda buat di sini akan langsung terlihat di halaman Kontak publik (real-time). 
              Data disimpan di database Supabase sehingga dapat diakses dari perangkat apa pun.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AdminKontak;
