"use client";

import React, { useState, useEffect } from "react";
import { dataStore, useSupabaseData } from "@/lib/dataStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { showSuccess, showError } from "@/utils/toast";

interface ContactInfo {
  id: string;
  alamat: string;
  email: string;
  telepon: string;
  jam_operasional: string;
  updated_at: string;
}

const AdminKontak: React.FC = () => {
  const navigate = useNavigate();
  const { data: contactData, loading, refresh } = useSupabaseData<ContactInfo>(
    () => dataStore.getContactInfo(),
    ["contact_info"]
  );
  const [form, setForm] = useState<Omit<ContactInfo, "id" | "updated_at">>({
    alamat: "",
    email: "",
    telepon: "",
    jam_operasional: ""
  });
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (contactData && contactData.length > 0) {
      const data = contactData[0];
      setForm({
        alamat: data.alamat || "",
        email: data.email || "",
        telepon: data.telepon || "",
        jam_operasional: data.jam_operasional || ""
      });
    }
  }, [contactData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        id: contactData?.[0]?.id || "contact-default"
      };
      await dataStore.upsertContactInfo(payload);
      showSuccess(editing ? "Informasi kontak diperbarui" : "Informasi kontak ditambahkan");
      setEditing(false);
      setShowForm(false);
      refresh();
    } catch (err) {
      showError("Gagal menyimpan informasi kontak");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Yakin ingin menghapus informasi kontak?")) return;
    try {
      await dataStore.deleteContactInfo(contactData?.[0]?.id || "");
      showSuccess("Informasi kontak dihapus");
      setShowForm(false);
      refresh();
    } catch (err) {
      showError("Gagal menghapus informasi kontak");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Kelola Informasi Kontak</h2>
      
      {loading && contactData.length === 0 ? (
        <p className="text-slate-600">Memuat data kontak...</p>
      ) : !loading ? (
        <>
          {/* Form Tambah/Edit */}
          {showForm && (
            <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 mb-6 text-white">
              <h3 className="text-xl font-bold mb-4">
                {editing ? "Edit Informasi Kontak" : "Tambah Informasi Kontak Baru"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wide">Alamat Lengkap</label>
                    <Input
                      value={form.alamat}
                      onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                      placeholder="Masukkan alamat lengkap"
                      className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wide">Email</label>
                    <Input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      type="email"
                      placeholder="email@contoh.com"
                      className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wide">Telepon / WhatsApp</label>
                    <Input
                      value={form.telepon}
                      onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                      type="tel"
                      placeholder="08xx-xxxx-xxxx"
                      className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wide">Jam Operasional</label>
                    <Input
                      value={form.jam_operasional}
                      onChange={(e) => setForm({ ...form, jam_operasional: e.target.value })}
                      placeholder="Contoh: Senin-Jumat 08.00-17.00"
                      className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5">
                    <span>{editing ? "Update" : "Simpan"}</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    className="flex-1 border-sky-600 text-sky-600 hover:bg-sky-50 py-2.5"
                  >
                    Batal
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Daftar Kontak */}
          <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-xl font-bold mb-4">Data Kontak Saat Ini</h3>
            {contactData.length === 0 ? (
              <p className="text-slate-500">Belum ada data informasi kontak. Tambah data di atas.</p>
            ) : (
              <div className="space-y-4">
                {contactData.map((item) => (
                  <div key={item.id} className="p-4 bg-slate-800 rounded-lg border border-slate-600">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sky-400">Alamat:</span>
                      <span className="text-slate-300 truncate max-w-xs">{item.alamat}</span>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sky-400">Email:</span>
                      <a href={`mailto:${item.email}`} className="text-sky-400 hover:underline">
                        {item.email}
                      </a>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sky-400">Telepon:</span>
                      <span className="text-slate-300">{item.telepon}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-sky-400">Jam Operasional:</span>
                      <span className="text-slate-300">{item.jam_operasional}</span>
                    </div>
                    <div className="text-right">
                      <small className="text-slate-500 text-xs">
                        {new Date(item.updated_at).toLocaleDateString()}
                      </small>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setForm({
                            alamat: item.alamat,
                            email: item.email,
                            telepon: item.telepon,
                            jam_operasional: item.jam_operasional
                          });
                          setEditing(true);
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete()}
                      >
                        Hapus
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
};

interface Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

export default AdminKontak;