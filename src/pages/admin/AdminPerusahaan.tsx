import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const AdminPerusahaan: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>("profil");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<any>({});

  // Baca section dari query string, misal /admin/perusahaan?section=visi-misi
  useEffect(() => {
    const sectionFromUrl = searchParams.get("section");
    if (sectionFromUrl) {
      setActiveSection(sectionFromUrl);
    }
  }, [searchParams]);

  // Inisialisasi form data berdasarkan section
  useEffect(() => {
    resetFormData();
  }, [activeSection]);

  const resetFormData = () => {
    switch (activeSection) {
      case "profil":
        setFormData({
          judul: "Profil Perusahaan",
          subtitle: "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
          konten: "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional."
        });
        break;
      case "visi-misi":
        setFormData({
          visi: "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.",
          misi: "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten."
        });
        break;
      case "nilai-inti":
        setFormData({
          nilaiInti: [
            { id: 1, title: "Integritas Mutlak", desc: "Satu kata dengan perbuatan. Komitmen yang diberikan langsung ditunaikan tanpa alasan dan tanpa kompromi." },
            { id: 2, title: "Mutu Tanpa Tawar", desc: "Standar kualitas tertinggi di setiap proses — dari perencanaan hingga serah terima proyek." },
            { id: 3, title: "Tepat Waktu", desc: "Ketepatan waktu adalah kehormatan. Proyek selesai sesuai jadwal yang dijanjikan." },
            { id: 4, title: "Kepercayaan", desc: "Membangun hubungan jangka panjang berbasis kepercayaan, transparansi, dan saling menghargai." },
            { id: 5, title: "Inovasi Berkelanjutan", desc: "Terus belajar dan mengadopsi solusi terbaik untuk meningkatkan efisiensi dan hasil kerja." },
            { id: 6, title: "Tim yang Solid", desc: "Setiap anggota tim saling mendukung, berbagi pengetahuan, dan bekerja dengan sepenuh hati." }
          ]
        });
        break;
      case "struktur":
        setFormData({
          struktur: [
            { id: 1, title: "Direktur", name: "Mustafa Hamid" },
            { id: 2, title: "Wakil Direktur I", name: "Mansur, S" },
            { id: 3, title: "Wakil Direktur II", name: "Rieja Alfath Ramadhan" },
            { id: 4, title: "Komanditer", name: "Maulana Fajri" }
          ]
        });
        break;
      case "strategi":
        setFormData({
          strategi: [
            { id: 1, title: "Kualitas Tanpa Kompromi", desc: "Setiap material, proses, dan hasil kerja melalui QC ketat berstandar nasional dan internasional." },
            { id: 2, title: "Efisiensi Biaya Proyek", desc: "Pengelolaan RAB yang transparan dan optimasi sumber daya untuk memberikan harga kompetitif." },
            { id: 3, title: "Pengembangan SDM Berkelanjutan", desc: "Investasi pelatihan dan sertifikasi berkelanjutan agar SDM selalu relevan dengan industri." }
          ]
        });
        break;
      default:
        setFormData({});
    }
  };

  const handleSave = () => {
    // Simulasi penyimpanan - dalam aplikasi nyata, ini akan mengirim ke backend
    setIsEditing(false);
    alert("Perubahan berhasil disimpan!");
    // Reset form data setelah disimpan
    resetFormData();
  };

  const handleAddNilaiInti = () => {
    setFormData(prev => ({
      ...prev,
      nilaiInti: [...prev.nilaiInti, {
        id: Date.now(),
        title: "Nilai Inti Baru",
        desc: "Deskripsi nilai inti baru"
      }]
    }));
  };

  const handleDeleteNilaiInti = (id: number) => {
    setFormData(prev => ({
      ...prev,
      nilaiInti: prev.nilaiInti.filter((item: any) => item.id !== id)
    }));
  };

  const handleAddStrategi = () => {
    setFormData(prev => ({
      ...prev,
      strategi: [...prev.strategi, {
        id: Date.now(),
        title: "Strategi Baru",
        desc: "Deskripsi strategi baru"
      }]
    }));
  };

  const handleDeleteStrategi = (id: number) => {
    setFormData(prev => ({
      ...prev,
      strategi: prev.strategi.filter((item: any) => item.id !== id)
    }));
  };

  const sections = [
    { id: "profil", label: "Profil Perusahaan" },
    { id: "visi-misi", label: "Visi & Misi" },
    { id: "nilai-inti", label: "Nilai Inti" },
    { id: "struktur", label: "Struktur Organisasi" },
    { id: "strategi", label: "Strategi Bisnis" }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Kelola Halaman Perusahaan</h1>
            <p className="text-sm text-slate-500 mt-1">Edit konten halaman perusahaan</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              {isEditing ? "Batal" : "Edit Konten"}
            </button>
          )}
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
                  disabled={isEditing}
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
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Judul</label>
                      <input
                        type="text"
                        value={formData.judul || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, judul: e.target.value }))}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subtitle</label>
                      <textarea
                        value={formData.subtitle || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
                      <textarea
                        value={formData.konten || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, konten: e.target.value }))}
                        rows={5}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={handleSave}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Simpan Perubahan
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Konten Profil</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Judul</label>
                        <p className="text-slate-800 font-medium">{formData.judul || "Profil Perusahaan"}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Subtitle</label>
                        <p className="text-slate-600">{formData.subtitle || "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya."}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
                        <p className="text-slate-600">{formData.konten || "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional."}</p>
                      </div>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Edit Konten
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === "visi-misi" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Visi & Misi</h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Visi</label>
                      <textarea
                        value={formData.visi || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, visi: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
                      <textarea
                        value={formData.misi || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, misi: e.target.value }))}
                        rows={4}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={handleSave}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Simpan Perubahan
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Konten Visi & Misi</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Visi</label>
                        <p className="text-slate-600">{formData.visi || "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi."}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
                        <p className="text-slate-600">{formData.misi || "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten."}</p>
                      </div>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Edit Konten
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === "nilai-inti" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Nilai Inti</h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <button
                        onClick={handleAddNilaiInti}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium"
                      >
                        Tambah Nilai Inti
                      </button>
                    </div>
                    {formData.nilaiInti && formData.nilaiInti.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <label className="block text-sm font-medium text-slate-700">Judul</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  nilaiInti: prev.nilaiInti.map((i: any) =>
                                    i.id === item.id ? { ...i, title: e.target.value } : i
                                  )
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <button
                            onClick={() => handleDeleteNilaiInti(item.id)}
                            className="text-red-500 hover:text-red-700 hover:underline"
                          >
                            Hapus
                          </button>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                          <textarea
                            value={item.desc || ""}
                            onChange={(e) => {
                              setFormData(prev => ({
                                ...prev,
                                nilaiInti: prev.nilaiInti.map((i: any) =>
                                  i.id === item.id ? { ...i, desc: e.target.value } : i
                                )
                              }));
                            }}
                            rows={3}
                            className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                          />
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end space-x-3 mt-4">
                      <button
                        onClick={handleSave}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Simpan Perubahan
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Konten Nilai Inti</h3>
                    <div className="space-y-4">
                      <p className="text-sm text-slate-600">
                        Enam nilai inti: Integritas Mutlak, Mutu Tanpa Tawar, Tepat Waktu, Kepercayaan, Inovasi Berkelanjutan, Tim yang Solid
                      </p>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Edit Nilai Inti
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === "struktur" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Struktur Organisasi</h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <button
                        onClick={() => {
                          // Untuk struktur, kita bisa menambah posisi baru
                          alert("Fitur tambah posisi struktur akan segera tersedia");
                        }}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium"
                      >
                        Tambah Posisi
                      </button>
                    </div>
                    {formData.struktur && formData.struktur.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <label className="block text-sm font-medium text-slate-700">Jabatan</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  struktur: prev.struktur.map((i: any) =>
                                    i.id === item.id ? { ...i, title: e.target.value } : i
                                  )
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-700">Nama</label>
                            <input
                              type="text"
                              value={item.name || ""}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  struktur: prev.struktur.map((i: any) =>
                                    i.id === item.id ? { ...i, name: e.target.value } : i
                                  )
                                ));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end space-x-3 mt-4">
                      <button
                        onClick={handleSave}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Simpan Perubahan
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Susunan Pengurus</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {formData.struktur && formData.struktur.map((item: any) => (
                          <div key={item.id} className="p-4 bg-white rounded-lg border">
                            <p className="font-bold text-slate-900">{item.title}</p>
                            <p className="text-sm text-slate-600">{item.name}</p>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Edit Struktur
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === "strategi" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Strategi Bisnis</h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <button
                        onClick={handleAddStrategi}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium"
                      >
                        Tambah Strategi
                      </button>
                    </div>
                    {formData.strategi && formData.strategi.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <label className="block text-sm font-medium text-slate-700">Judul Strategi</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  strategi: prev.strategi.map((i: any) =>
                                    i.id === item.id ? { ...i, title: e.target.value } : i
                                  )
                                ));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-700">Deskripsi</label>
                            <textarea
                              value={item.desc || ""}
                              onChange={(e) => {
                                setFormData(prev => ({
                                  ...prev,
                                  strategi: prev.strategi.map((i: any) =>
                                    i.id === item.id ? { ...i, desc: e.target.value } : i
                                  )
                                ));
                              }}
                              rows={3}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                            />
                          </div>
                          <button
                            onClick={() => handleDeleteStrategi(item.id)}
                            className="text-red-500 hover:text-red-700 hover:underline"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end space-x-3 mt-4">
                      <button
                        onClick={handleSave}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Simpan Perubahan
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Konten Strategi Bisnis</h3>
                    <div className="space-y-4">
                      <p className="text-sm text-slate-600">
                        Tiga strategi: Kualitas Tanpa Kompromi, Efisiensi Biaya Proyek, Pengembangan SDM Berkelanjutan
                      </p>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium"
                      >
                        Edit Strategi
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPerusahaan;