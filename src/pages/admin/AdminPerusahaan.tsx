import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AdminLayout from "./AdminLayout";

const AdminPerusahaan: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>("profil");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<Record<string, any>>({});

  // Load initial data from URL and localStorage
  useEffect(() => {
    const sectionFromUrl = searchParams.get("section");
    if (sectionFromUrl) {
      setActiveSection(sectionFromUrl);
    }
  }, [searchParams]);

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
        // Load nilai inti default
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
        // Load google review from localStorage if exists
        if (typeof window !== "undefined") {
          try {
            const saved = localStorage.getItem("hsk_review");
            if (saved) {
              const parsed = JSON.parse(saved);
              setFormData(prev => ({ ...prev, googleReview: parsed }));
            }
          } catch (e) {
            console.error("Failed to parse google review from localStorage", e);
          }
        }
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
    // Save google review to localStorage if exists
    if (activeSection === "nilai-inti" && formData.googleReview) {
      try {
        localStorage.setItem("hsk_review", JSON.stringify(formData.googleReview));
      } catch (e) {
        console.error("Failed to save google review to localStorage", e);
      }
    }
    setIsEditing(false);
    alert("Perubahan berhasil disimpan!");
    // Reset form data after saving to reflect latest
    resetFormData();
  };

  const handleAddNilaiInti = () => {
    setFormData((prev: Record<string, any>) => ({
      ...prev,
      nilaiInti: [...prev.nilaiInti, {
        id: Date.now(),
        title: "Nilai Inti Baru",
        desc: "Deskripsi nilai inti baru"
      }]
    }));
  };

  const handleDeleteNilaiInti = (id: number) => {
    setFormData((prev: Record<string, any>) => ({
      ...prev,
      nilaiInti: prev.nilaiInti.filter((item: any) => item.id !== id)
    }));
  };

  const handleAddStrategi = () => {
    setFormData((prev: Record<string, any>) => ({
      ...prev,
      strategi: [...prev.strategi, {
        id: Date.now(),
        title: "Strategi Baru",
        desc: "Deskripsi strategi baru"
      }]
    }));
  };

  const handleDeleteStrategi = (id: number) => {
    setFormData((prev: Record<string, any>) => ({
      ...prev,
      strategi: prev.strategi.filter((item: any) => item.id !== id)
    }));
  };

  // Google review handlers
  const [googleReviewForm, setGoogleReviewForm] = useState({
    name: "",
    project: "",
    review: "",
    rating: 5,
    photos: [] as string[],
    photoPreviews: [] as string[]
  });
  const [googlePhotoPreviews, setGooglePhotoPreviews] = useState<string[]>([]);
  const googleFileInputRef = useRef<HTMLInputElement>(null);

  // Initialize google review form from formData.googleReview when editing starts
  useEffect(() => {
    if (isEditing && activeSection === "nilai-inti" && formData.googleReview) {
      const { name, project, review, rating, photos } = formData.googleReview;
      setGoogleReviewForm({
        name: name || "",
        project: project || "",
        review: review || "",
        rating: rating || 5,
        photos: photos || [],
        photoPreviews: photos || []
      });
      setGooglePhotoPreviews(photos || []);
    }
  }, [isEditing, activeSection, formData.googleReview]);

  const handleGooglePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (googleReviewForm.photos.length + newFiles.length > 5) {
      alert("Maksimal 5 foto saja");
      return;
    }
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
    setGoogleReviewForm(prev => ({
      ...prev,
      photos: [...prev.photos, ...newFiles],
      photoPreviews: [...prev.photoPreviews, ...newPreviews]
    }));
    setGooglePhotoPreviews(prev => [...prev, ...newPreviews]);
  };

  const removeGooglePhoto = (index: number) => {
    setGoogleReviewForm(prev => {
      const newPhotos = prev.photos.filter((_, i) => i !== index);
      const newPreviews = prev.photoPreviews.filter((_, i) => i !== index);
      return { ...prev, photos: newPhotos, photoPreviews: newPreviews };
    });
    setGooglePhotoPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleGoogleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleReviewForm.name || !googleReviewForm.review) {
      alert("Mohon isi nama dan ulasan Anda");
      return;
    }
    const newReview = {
      ...googleReviewForm,
      photos: googleReviewForm.photoPreviews
    };
    setFormData(prev => ({ ...prev, googleReview: newReview }));
    // Also update localStorage immediately for preview
    try {
      localStorage.setItem("hsk_review", JSON.stringify(newReview));
    } catch (e) {
      console.error("Failed to save google review to localStorage", e);
    }
    setIsEditing(false);
    alert("Ulasan berhasil disimpan!");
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
              Edit Konten
            </button>
          )}
        </div>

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
                        onChange={(e) => setFormData((prev: Record<string, any>) => ({ ...prev, judul: e.target.value }))}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subtitle</label>
                      <textarea
                        value={formData.subtitle || ""}
                        onChange={(e) => setFormData((prev: Record<string, any>) => ({ ...prev, subtitle: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
                      <textarea
                        value={formData.konten || ""}
                        onChange={(e) => setFormData((prev: Record<string, any>) => ({ ...prev, konten: e.target.value }))}
                        rows={5}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button onClick={handleSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
                        Simpan Perubahan
                      </button>
                      <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">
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
                      <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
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
                        onChange={(e) => setFormData((prev: Record<string, any>) => ({ ...prev, visi: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
                      <textarea
                        value={formData.misi || ""}
                        onChange={(e) => setFormData((prev: Record<string, any>) => ({ ...prev, misi: e.target.value }))}
                        rows={4}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button onClick={handleSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
                        Simpan Perubahan
                      </button>
                      <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">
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
                      <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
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
                    {/* Nilai Inti editable list */}
                    <div className="mb-4">
                      <button onClick={handleAddNilaiInti} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium">
                        Tambah Nilai Inti
                      </button>
                    </div>
                    {formData.nilaiInti && formData.nilaiInti.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-slate-700">Judul</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData((prev: Record<string, any>) => ({
                                  ...prev,
                                  nilaiInti: prev.nilaiInti.map((i: any) => i.id === item.id ? { ...i, title: e.target.value } : i)
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <button onClick={() => handleDeleteNilaiInti(item.id)} className="text-red-500 hover:text-red-700 hover:underline ml-4 mt-2">
                            Hapus
                          </button>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                          <textarea
                            value={item.desc || ""}
                            onChange={(e) => {
                              setFormData((prev: Record<string, any>) => ({
                                ...prev,
                                nilaiInti: prev.nilaiInti.map((i: any) => i.id === item.id ? { ...i, desc: e.target.value } : i)
                              }));
                            }}
                            rows={3}
                            className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                          />
                        </div>
                      </div>
                    ))}
                    {/* Google Review editable form */}
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-4">Ulasan Google</h3>
                      <form onSubmit={handleGoogleReviewSubmit} className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Penilaian</label>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button key={star} type="button" onClick={() => setGoogleReviewForm(prev => ({ ...prev, rating: star }))} className="transition-transform hover:scale-110">
                                <Star className={`w-4 h-4 ${star <= googleReviewForm.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                              </button>
                            ))}
                            <span className="ml-2 text-xs font-bold text-sky-600">{googleReviewForm.rating}.0 / 5.0</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Nama Lengkap *</label>
                          <input type="text" required value={googleReviewForm.name} onChange={(e) => setGoogleReviewForm(prev => ({ ...prev, name: e.target.value }))} placeholder="Masukkan nama Anda" className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Proyek / Layanan</label>
                          <input type="text" value={googleReviewForm.project} onChange={(e) => setGoogleReviewForm(prev => ({ ...prev, project: e.target.value }))} placeholder="Cth: Pembangunan Gedung, Pengadaan Material, dll" className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Ulasan Anda *</label>
                          <textarea required rows={4} value={googleReviewForm.review} onChange={(e) => setGoogleReviewForm(prev => ({ ...prev, review: e.target.value }))} placeholder="Ceritakan pengalaman Anda bekerja dengan kami..." className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Lampirkan Foto <span className="text-slate-400 font-normal">(Maks. 5 foto)</span></label>
                          <input ref={googleFileInputRef} type="file" accept="image/*" multiple onChange={handleGooglePhotoChange} className="hidden" />
                          {googlePhotoPreviews.length > 0 && (
                            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-3">
                              {googlePhotoPreviews.map((src, i) => (
                                <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border-2 border-sky-200 bg-slate-100">
                                  <img src={src} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                                  <button type="button" onClick={() => removeGooglePhoto(i)} className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-90 group-hover:opacity-100 transition-opacity shadow-md">
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                          {googlePhotoPreviews.length < 5 && (
                            <button type="button" onClick={() => googleFileInputRef.current?.click()} className="w-full border-2 border-dashed border-sky-300 hover:border-sky-500 bg-sky-50/50 hover:bg-sky-50 rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors group">
                              <div className="w-10 h-10 rounded-full bg-sky-100 group-hover:bg-sky-200 text-sky-600 flex items-center justify-center transition-colors">
                                <Camera className="w-5 h-5" />
                              </div>
                              <div className="text-center">
                                <p className="text-xs font-bold text-sky-700">Klik untuk upload foto</p>
                                <p className="text-[10px] text-slate-500 mt-0.5">JPG, PNG (Maks. 5 foto)</p>
                              </div>
                            )
                          )}
                          {googlePhotoPreviews.length >= 5 && <p className="text-[11px] text-amber-600 font-medium mt-2 text-center">✓ Batas maksimal 5 foto tercapai</p>}
                        </div>
                        <button type="submit" className="w-full bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-bold text-sm py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg">
                          <Send className="w-4 h-4" /> Kirim Ulasan {googlePhotoPreviews.length > 0 && `(${googlePhotoPreviews.length} foto)`}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-2 text-xs text-slate-500">
                          <ThumbsUp className="w-3 h-3" />
                          <span>Ulasan dan foto akan ditinjau sebelum dipublikasikan</span>
                        </div>
                      </form>
                    </div>
                    <div className="flex justify-end space-x-3 mt-4">
                      <button onClick={handleSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
                        Simpan Perubahan
                      </button>
                      <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">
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
                    </div>
                    {/* Google Review preview */}
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-4">Ulasan Google</h3>
                      {formData.googleReview ? (
                        <div className="bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg">
                          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                                {formData.googleReview.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h3 className="font-bold text-base text-slate-900">{formData.googleReview.name}</h3>
                                {formData.googleReview.project && (
                                  <p className="text-xs text-sky-600 font-semibold">{formData.googleReview.project}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className={`w-4 h-4 ${s <= formData.googleReview.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed">{formData.googleReview.review}</p>
                          {formData.googleReview.photos.length > 0 && (
                            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-4">
                              {formData.googleReview.photos.map((photo, idx) => (
                                <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className="w-full aspect-square object-cover rounded-lg border border-slate-200" />
                              ))}
                            </div>
                          )}
                          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <ThumbsUp className="w-3.5 h-3.5 text-sky-600" />
                              <span>Ulasan Anda telah dipublikasikan</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-slate-50 to-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                              <MessageSquare className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900">Belum Ada Ulasan Google</h3>
                          </div>
                          <p className="text-xs text-slate-500 mb-6">Ulasan akan muncul di sini setelah dikirim melalui halaman publik</p>
                        </div>
                      )}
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
                      <button onClick={() => alert("Fitur tambah posisi struktur akan segera tersedia")} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium">
                        Tambah Posisi
                      </button>
                    </div>
                    {formData.struktur && formData.struktur.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-slate-700">Jabatan</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData((prev: Record<string, any>) => ({
                                  ...prev,
                                  struktur: prev.struktur.map((i: any) => i.id === item.id ? { ...i, title: e.target.value } : i)
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <div className="flex-1 ml-4">
                            <label className="block text-sm font-medium text-slate-700">Nama</label>
                            <input
                              type="text"
                              value={item.name || ""}
                              onChange={(e) => {
                                setFormData((prev: Record<string, any>) => ({
                                  ...prev,
                                  struktur: prev.struktur.map((i: any) => i.id === item.id ? { ...i, name: e.target.value } : i)
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end space-x-3 mt-4">
                      <button onClick={handleSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
                        Simpan Perubahan
                      </button>
                      <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Preview Susunan Pengurus</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {formData.struktur && formData.struktur.map((item: any) => (
                        <div key={item.id} className="p-4 bg-white rounded-lg border">
                          <p className="font-bold text-slate-900">{item.title}</p>
                          <p className="text-sm text-slate-600">{item.name}</p>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium mt-4">
                      Edit Struktur
                    </button>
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
                      <button onClick={handleAddStrategi} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium">
                        Tambah Strategi
                      </button>
                    </div>
                    {formData.strategi && formData.strategi.map((item: any) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-slate-700">Judul Strategi</label>
                            <input
                              type="text"
                              value={item.title || ""}
                              onChange={(e) => {
                                setFormData((prev: Record<string, any>) => ({
                                  ...prev,
                                  strategi: prev.strategi.map((i: any) => i.id === item.id ? { ...i, title: e.target.value } : i)
                                }));
                              }}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                            />
                          </div>
                          <div className="flex-1 ml-4">
                            <label className="block text-sm font-medium text-slate-700">Deskripsi</label>
                            <textarea
                              value={item.desc || ""}
                              onChange={(e) => {
                                setFormData((prev: Record<string, any>) => ({
                                  ...prev,
                                  strategi: prev.strategi.map((i: any) => i.id === item.id ? { ...i, desc: e.target.value } : i)
                                }));
                              }}
                              rows={3}
                              className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none"
                            />
                          </div>
                        </div>
                        <button onClick={() => handleDeleteStrategi(item.id)} className="text-red-500 hover:text-red-700 hover:underline mt-2">
                          Hapus
                        </button>
                      </div>
                    ))}
                    <div className="flex justify-end space-x-3 mt-4">
                      <button onClick={handleSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
                        Simpan Perubahan
                      </button>
                      <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">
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
                      <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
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