"use client";

import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import {
  FileCheck2,
  ShieldCheck,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Search,
  Sparkles,
  FileText,
  Info,
  ChevronRight,
  Receipt,
  BadgePercent,
  Landmark,
  Plus,
  Edit2,
  Trash2,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { dataStore, useSupabaseData, BarePajakItem } from "@/lib/dataStore";
import { showSuccess, showError } from "@/utils/toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const categoryIcons: Record<string, React.ElementType> = {
  "Pajak Pusat": Landmark,
  "Pajak Daerah": Building2,
};

const AdminBarePajak: React.FC = () => {
  const { data: barePajak, loading, refresh } = useSupabaseData<BarePajakItem>(
    () => dataStore.getBarePajak(),
    ["bare_pajak"]
  );

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedTax, setSelectedTax] = useState<BarePajakItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Omit<BarePajakItem, "id"> & { id?: string }>({
    title: "",
    description: "",
    content: "",
    category: "Pajak Daerah",
    location: "",
    year: "",
    status: "Aktif",
    iconType: "sd",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-800",
  });

  const categories = ["Semua", "Pajak Pusat", "Pajak Daerah"];

  const startCreate = () => {
    setForm({
      title: "",
      description: "",
      content: "",
      category: "Pajak Daerah",
      location: "",
      year: "",
      status: "Aktif",
      iconType: "sd",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-800",
    });
    setEditing(null);
    setShowForm(true);
  };

  const startEdit = (item: BarePajakItem) => {
    setForm({ ...item });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showError("Judul pajak wajib diisi");
      return;
    }
    setSaving(true);
    try {
      const payload: BarePajakItem = {
        id: editing || crypto.randomUUID(),
        title: form.title,
        description: form.description,
        content: form.content,
        category: form.category,
        location: form.location,
        year: form.year,
        status: form.status,
        iconType: form.iconType,
        iconBg: form.iconBg,
      };
      await dataStore.upsertBarePajak(payload);
      await refresh();
      setShowForm(false);
      setEditing(null);
      showSuccess(editing ? "Pajak diperbarui" : "Pajak ditambahkan");
    } catch (err) {
      showError("Gagal menyimpan: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pajak ini?")) return;
    try {
      await dataStore.deleteBarePajak(id);
      await refresh();
      showSuccess("Pajak dihapus");
    } catch (err) {
      showError("Gagal menghapus: " + (err as Error).message);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset ke data awal?")) return;
    try {
      await dataStore.resetBarePajak();
      await refresh();
      showSuccess("Data pajak direset");
    } catch (err) {
      showError("Gagal reset: " + (err as Error).message);
    }
  };

  const filteredTaxes = barePajak.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(search.toLowerCase())) ||
      (item.location && item.location.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <AdminLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pajak</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data pajak dan informasi terkait</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
            <Button size="sm" onClick={startCreate}>
              <Plus className="w-4 h-4 mr-2" /> Tambah
            </Button>
          </div>
        </div>

        {/* Info Stats Banner */}
        <section className="bg-slate-900 text-white py-8 border-b border-slate-800 rounded-t-xl -mt-6 -mx-6 mb-0 px-6">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Status Wajib Pajak</p>
                  <p className="font-bold text-sm sm:text-base text-white">Taat & Aktif</p>
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                  <BadgePercent className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Status Usaha</p>
                  <p className="font-bold text-sm sm:text-base text-white">PKP Terdaftar</p>
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Receipt className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Integrasi Sistem</p>
                  <p className="font-bold text-sm sm:text-base text-white">e-Faktur & DJP</p>
                </div>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Pelaporan SPT</p>
                  <p className="font-bold text-sm sm:text-base text-white">Tepat Waktu</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 sm:py-16 bg-slate-50 min-h-[500px] -mt-4 rounded-b-xl">
          <div className="container mx-auto max-w-7xl px-4">

            {/* Controls: Search and Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              {/* Category tabs */}
              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? "bg-sky-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari jenis pajak..."
                  className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                />
              </div>
            </div>

            {/* Cards Grid */}
            {loading && barePajak.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-slate-600 font-medium text-sm">Memuat data perpajakan...</p>
              </div>
            ) : filteredTaxes.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <Info className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1">Data Tidak Tersedia</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
                  {search
                    ? `Tidak ada data pajak yang cocok dengan kata kunci "${search}".`
                    : "Belum ada data pajak yang tersedia untuk kategori ini."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTaxes.map((item) => {
                  const IconComponent = categoryIcons[item.category] || FileText;
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all duration-300 p-6 flex flex-col justify-between relative group"
                    >
                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => startEdit(item)}
                          className="p-1.5 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-100 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div>
                        {/* Top Badges */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border border-sky-100 text-sky-700 text-[11px] font-semibold">
                            <IconComponent className="w-3.5 h-3.5" />
                            {item.category}
                          </span>

                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {item.status || "Aktif"}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-2.5 group-hover:text-sky-600 transition-colors leading-snug">
                          {item.title}
                        </h3>

                        {/* Description */}
                        <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                          {item.description || "Kepatuhan dan pelaporan administrasi perpajakan yang dilaksanakan secara tertib sesuai regulasi."}
                        </p>
                      </div>

                      {/* Metadata footer */}
                      <div className="pt-4 border-t border-slate-100 mt-2">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                          <div className="flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{item.location || "Indonesia"}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.year || "2024 / 2025"}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sky-600 font-semibold text-xs pt-1">
                          <span>Lihat Detail Kepatuhan</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Compliance statement callout */}
            <div className="mt-12 bg-gradient-to-r from-slate-900 to-sky-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md border border-slate-800">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold mb-3 border border-sky-400/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  Integritas & Akuntabilitas
                </div>
                <h4 className="text-lg sm:text-xl font-bold mb-2 text-white">
                  Komitmen Tertib Pajak CV Hanya Satu Kata
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Sebagai badan usaha konstruksi dan pengadaan terpercaya, seluruh transaksi, pemotongan, dan pembayaran pajak daerah maupun pusat dikelola dengan tertib melalui kanal resmi DJP Online dan Badan Pendapatan Daerah.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-1" />
                  <span className="text-[11px] font-semibold text-slate-200">100% Kepatuhan</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Modal Detail Pajak */}
      <Dialog open={!!selectedTax} onOpenChange={(open) => !open && setSelectedTax(null)}>
        <DialogContent className="max-w-xl bg-white p-6 sm:p-8 rounded-2xl">
          {selectedTax && (
            <div>
              <DialogHeader className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold">
                    {selectedTax.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {selectedTax.status || "Aktif"}
                  </span>
                </div>
                <DialogTitle className="text-xl font-bold text-slate-900 leading-snug">
                  {selectedTax.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500 pt-1">
                  Keterangan dan kepatuhan administrasi perpajakan
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Ringkasan
                  </p>
                  <p className="text-slate-800 leading-relaxed text-xs sm:text-sm">
                    {selectedTax.description}
                  </p>
                </div>

                {selectedTax.content && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Keterangan Detail & Regulasi
                    </p>
                    <p className="text-slate-700 leading-relaxed text-xs sm:text-sm whitespace-pre-line bg-sky-50/50 p-4 rounded-xl border border-sky-100">
                      {selectedTax.content}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Wilayah Yurisdiksi</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {selectedTax.location || "Indonesia"}
                    </span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-400 block font-medium">Tahun / Periode</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      {selectedTax.year || "2024 / 2025"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Form Tambah/Edit */}
      {showForm && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-800">
                {editing ? "Edit Pajak" : "Tambah Pajak Baru"}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <Label>Judul <span className="text-red-500">*</span></Label>
                <Input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Kategori</Label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                >
                  <option value="Pajak Daerah">Pajak Daerah</option>
                  <option value="Pajak Pusat">Pajak Pusat</option>
                </select>
              </div>
              <div>
                <Label>Deskripsi</Label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500 h-24 resize-none"
                  rows={3}
                ></textarea>
              </div>
              <div>
                <Label>Konten</Label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500 h-32 resize-none"
                  rows={4}
                ></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Lokasi</Label>
                  <Input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Tahun</Label>
                  <Input
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Non-Aktif">Non-Aktif</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ikon Type</Label>
                  <select
                    value={form.iconType}
                    onChange={(e) => setForm({ ...form, iconType: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                  >
                    <option value="sd">sd</option>
                    <option value="rektorat">rektorat</option>
                    <option value="pertanian">pertanian</option>
                    <option value="nikah">nikah</option>
                    <option value="ponpes">ponpes</option>
                  </select>
                </div>
                <div>
                  <Label>Ikon Background</Label>
                  <select
                    value={form.iconBg}
                    onChange={(e) => setForm({ ...form, iconBg: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-sky-500"
                  >
                    <option value="bg-gradient-to-br from-emerald-500 to-teal-800">Emerald to Teal</option>
                    <option value="bg-gradient-to-br from-sky-500 to-blue-800">Sky to Blue</option>
                    <option value="bg-gradient-to-br from-amber-500 to-orange-600">Amber to Orange</option>
                    <option value="bg-gradient-to-br from-violet-500 to-purple-800">Violet to Purple</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>
                  {saving ? "Menyimpan..." : editing ? "Perbarui" : "Simpan"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Batal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminBarePajak;