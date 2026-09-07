import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const AdminPerusahaan: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>("profil");

  // Baca section dari query string, misal /admin/perusahaan?section=visi-misi
  useEffect(() => {
    const sectionFromUrl = searchParams.get("section");
    if (sectionFromUrl) {
      setActiveSection(sectionFromUrl);
    }
  }, [searchParams]);

  const sections = [
    { id: "profil", label: "Profil Perusahaan" },
    { id: "visi-misi", label: "Visi & Misi" },
    { id: "nilai-inti", label: "Nilai Inti" },
    { id: "struktur", label: "Struktur Organisasi" },
    { id: "strategi", label: "Strategi Bisnis" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Kelola Halaman Perusahaan</h1>
            <p className="text-sm text-slate-500 mt-1">Edit konten halaman perusahaan</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200">
            <nav className="flex -mb-px overflow-x-auto">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeSection === section.id
                      ? "border-sky-500 text-sky-600 bg-sky-50"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeSection === "profil" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Profil Perusahaan</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 text-sm">
                    📝 Fitur edit konten perusahaan dapat dilakukan langsung di file <code className="bg-blue-100 px-1 rounded">src/pages/Perusahaan.tsx</code>.
                  </p>
                </div>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Preview Konten Profil</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Judul</label>
                      <input type="text" defaultValue="Profil Perusahaan" className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subtitle</label>
                      <textarea defaultValue="Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya." rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg resize-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
                      <textarea defaultValue="CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional." rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-lg resize-none" />
                    </div>
                    <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Simpan Perubahan</button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "visi-misi" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Visi & Misi</h2>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Preview Konten Visi & Misi</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Visi</label>
                      <textarea defaultValue="Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi." rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg resize-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
                      <textarea defaultValue="1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten." rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg resize-none" />
                    </div>
                    <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Simpan Perubahan</button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "nilai-inti" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Nilai Inti</h2>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Preview Konten Nilai Inti</h3>
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">Enam nilai inti: Integritas Mutlak, Mutu Tanpa Tawar, Tepat Waktu, Kepercayaan, Inovasi Berkelanjutan, Tim yang Solid</p>
                    <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Tambah Nilai Inti</button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "struktur" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Struktur Organisasi</h2>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Preview Susunan Pengurus</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="font-bold text-slate-900">Direktur</p>
                        <p className="text-sm text-slate-600">Mustafa Hamid</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="font-bold text-slate-900">Wakil Direktur I</p>
                        <p className="text-sm text-slate-600">Mansur, S</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="font-bold text-slate-900">Wakil Direktur II</p>
                        <p className="text-sm text-slate-600">Rieja Alfath Ramadhan</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="font-bold text-slate-900">Komanditer</p>
                        <p className="text-sm text-slate-600">Maulana Fajri</p>
                      </div>
                    </div>
                    <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Edit Struktur</button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "strategi" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Strategi Bisnis</h2>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Preview Konten Strategi Bisnis</h3>
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">Tiga strategi: Kualitas Tanpa Kompromi, Efisiensi Biaya Proyek, Pengembangan SDM Berkelanjutan</p>
                    <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Edit Strategi</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPerusahaan;