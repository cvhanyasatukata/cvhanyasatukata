import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Star, Camera, X, Send, ThumbsUp, MessageSquare, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "./AdminLayout";

const AdminPerusahaan: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>("profil");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    const sectionFromUrl = searchParams.get("section");
    if (sectionFromUrl) {
      setActiveSection(sectionFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    resetFormData();
  }, [activeSection]);

  const resetFormData = async () => {
    try {
      switch (activeSection) {
        case "profil": {
          const { data, error } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          if (error || !data) {
            setFormData({
              judul: "Profil Perusahaan",
              subtitle: "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
              konten: "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional.",
            });
            return;
          }
          
          setFormData({
            judul: data.profil_judul || "Profil Perusahaan",
            subtitle: data.profil_subtitle || "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
            konten: data.profil_konten || "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional.",
          });
          break;
        }
        case "visi-misi": {
          const { data, error } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          if (error || !data) {
            setFormData({
              visi: "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.",
              misi: "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten.\n2. Tepat Mutu, Volume & Waktu - Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu tanpa kompromi kualitas.\n3. Kultur Tim Disiplin - Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi di setiap aspek.",
            });
            return;
          }
          
          setFormData({
            visi: data.visi || "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.",
            misi: data.misi || "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten.\n2. Tepat Mutu, Volume & Waktu - Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu tanpa kompromi kualitas.\n3. Kultur Tim Disiplin - Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi di setiap aspek.",
          });
          break;
        }
        case "nilai-inti": {
          const { data, error } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          if (error || !data) {
            setFormData({
              nilaiInti: [
                { id: 1, title: "Integritas Mutlak", desc: "Satu kata dengan perbuatan. Komitmen yang diberikan langsung ditunaikan tanpa alasan dan tanpa kompromi." },
                { id: 2, title: "Mutu Tanpa Tawar", desc: "Standar kualitas tertinggi di setiap proses — dari perencanaan hingga serah terima proyek." },
                { id: 3, title: "Tepat Waktu", desc: "Ketepatan waktu adalah kehormatan. Proyek selesai sesuai jadwal yang dijanjikan." },
                { id: 4, title: "Kepercayaan", desc: "Membangun hubungan jangka panjang berbasis kepercayaan, transparansi, dan saling menghargai." },
                { id: 5, title: "Inovasi Berkelanjutan", desc: "Terus belajar dan mengadopsi solusi terbaik untuk meningkatkan efisiensi dan hasil kerja." },
                { id: 6, title: "Tim yang Solid", desc: "Setiap anggota tim saling mendukung, berbagi pengetahuan, dan bekerja dengan sepenuh hati." },
              ],
              googleReviews: [],
            });
            return;
          }
          
          const jsonParse = <T,>(raw: unknown, fallback: T): T => {
            try {
              if (raw == null) return fallback;
              return JSON.parse(String(raw)) as T;
            } catch {
              return fallback;
            }
          };
          
          setFormData({
            nilaiInti: Array.isArray(data.nilai_inti) ? data.nilai_inti : jsonParse(data.nilai_inti, []),
            googleReviews: [],
          });
          break;
        }
        case "struktur": {
          const { data, error } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          if (error || !data) {
            setFormData({
              strukturImage: "",
              strukturTitle: "SUSUNAN PENGURUS",
              strukturSubtitle: "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
            });
            return;
          }
          
          setFormData({
            strukturImage: data.struktur_image || "",
            strukturTitle: data.struktur_title || "SUSUNAN PENGURUS",
            strukturSubtitle: data.struktur_subtitle || "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
          });
          break;
        }
        case "strategi": {
          const { data, error } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          if (error || !data) {
            setFormData({
              strategi: [
                { id: 1, title: "Kualitas Tanpa Kompromi", desc: "Setiap material, proses, dan hasil kerja melalui QC ketat berstandar nasional dan internasional." },
                { id: 2, title: "Efisiensi Biaya Proyek", desc: "Pengelolaan RAB yang transparan dan optimasi sumber daya untuk memberikan harga kompetitif." },
                { id: 3, title: "Pengembangan SDM Berkelanjutan", desc: "Investasi pelatihan dan sertifikasi berkelanjutan agar SDM selalu relevan dengan industri." },
              ],
            });
            return;
          }
          
          const jsonParse = <T,>(raw: unknown, fallback: T): T => {
            try {
              if (raw == null) return fallback;
              return JSON.parse(String(raw)) as T;
            } catch {
              return fallback;
            }
          };
          
          setFormData({
            strategi: Array.isArray(data.strategi) ? data.strategi : jsonParse(data.strategi, []),
          });
          break;
        }
        default:
          setFormData({});
      }
    } catch (error) {
      console.error("Error fetching perusahaan data:", error);
    }
  };

  const handleSave = async () => {
    try {
      const { data, error: selectError } = await supabase
        .from('perusahaan')
        .select('*')
        .single();
      
      if (selectError && selectError.code !== 'PGRST116') {
        console.error("Error checking existing perusahaan:", selectError);
        alert("Gagal memeriksa data perusahaan yang ada!");
        return;
      }
      
      const payload: any = {};
      
      if (activeSection === "profil") {
        payload.profil_judul = formData.judul;
        payload.profil_subtitle = formData.subtitle;
        payload.profil_konten = formData.konten;
      } else if (activeSection === "visi-misi") {
        payload.visi = formData.visi;
        payload.misi = formData.misi;
      } else if (activeSection === "nilai-inti") {
        payload.nilai_inti = formData.nilaiInti;
      } else if (activeSection === "struktur") {
        payload.struktur_image = formData.strukturImage;
        payload.struktur_title = formData.strukturTitle;
        payload.struktur_subtitle = formData.strukturSubtitle;
      } else if (activeSection === "strategi") {
        payload.strategi = formData.strategi;
      }
      
      if (data) {
        const { error: updateError } = await supabase
          .from('perusahaan')
          .update(payload)
          .eq('id', data.id);
        
        if (updateError) {
          console.error("Error updating perusahaan:", updateError);
          alert("Gagal menyimpan perubahan!");
          return;
        }
      } else {
        const { error: insertError } = await supabase
          .from('perusahaan')
          .insert(payload);
        
        if (insertError) {
          console.error("Error inserting perusahaan:", insertError);
          alert("Gagal menyimpan data baru!");
          return;
        }
      }
      
      alert("Perubahan berhasil disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving perusahaan:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  const handleAddStrategi = () => {
    setFormData((prev) => ({
      ...prev,
      strategi: [...(prev.strategi || []), { id: Date.now(), title: "Strategi Baru", desc: "Deskripsi strategi baru" }],
    }));
  };

  const handleDeleteStrategi = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      strategi: (prev.strategi || []).filter((item: any) => item.id !== id),
    }));
  };

  // Google Review form state
  const [reviewForm, setReviewForm] = useState({
    name: "", project: "", review: "", rating: 5, photoPreviews: [] as string[]
  });
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset form when section changes
  useEffect(() => {
    setReviewForm({ name: "", project: "", review: "", rating: 5, photoPreviews: [] });
    setEditingReviewId(null);
  }, [activeSection, isEditing]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (reviewForm.photoPreviews.length + newFiles.length > 5) {
      alert("Maksimal 5 foto saja");
      return;
    }
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
    setReviewForm((prev) => ({ ...prev, photoPreviews: [...prev.photoPreviews, ...newPreviews] }));
  };

  const removePhoto = (index: number) => {
    setReviewForm((prev) => ({
      ...prev,
      photoPreviews: prev.photoPreviews.filter((_, i) => i !== index),
    }));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.review) {
      alert("Mohon isi nama dan ulasan Anda");
      return;
    }
    const newReview = {
      id: editingReviewId || Date.now().toString(),
      name: reviewForm.name,
      project: reviewForm.project,
      review: reviewForm.review,
      rating: reviewForm.rating,
      photos: reviewForm.photoPreviews,
    };
    let updatedReviews: any[];
    if (editingReviewId) {
      updatedReviews = (formData.googleReviews || []).map((r: any) => r.id === editingReviewId ? newReview : r);
    } else {
      updatedReviews = [newReview, ...(formData.googleReviews || [])];
    }
    setFormData((prev) => ({ ...prev, googleReviews: updatedReviews }));
    
    // Save to Supabase
    try {
      const { data: existingData, error: selectError } = await supabase
        .from('perusahaan')
        .select('*')
        .single();
      
      if (selectError && selectError.code !== 'PGRST116') {
        console.error("Error checking existing perusahaan:", selectError);
        alert("Gagal menyimpan ulasan!");
        return;
      }
      
      const payload = {
        google_reviews: updatedReviews,
        updated_at: new Date().toISOString(),
      };
      
      if (existingData) {
        const { error: updateError } = await supabase
          .from('perusahaan')
          .update(payload)
          .eq('id', existingData.id);
        
        if (updateError) {
          console.error("Error updating perusahaan:", updateError);
          alert("Gagal menyimpan ulasan!");
          return;
        }
      } else {
        const { error: insertError } = await supabase
          .from('perusahaan')
          .insert(payload);
        
        if (insertError) {
          console.error("Error inserting perusahaan:", insertError);
          alert("Gagal menyimpan ulasan!");
          return;
        }
      }
    } catch (error) {
      console.error("Error saving review:", error);
    }
    
    setReviewForm({ name: "", project: "", review: "", rating: 5, photoPreviews: [] });
    setEditingReviewId(null);
    alert(editingReviewId ? "Ulasan berhasil diperbarui!" : "Ulasan berhasil ditambahkan!");
  };

  const handleEditReview = (review: any) => {
    setReviewForm({
      name: review.name,
      project: review.project || "",
      review: review.review,
      rating: review.rating || 5,
      photoPreviews: review.photos || [],
    });
    setEditingReviewId(review.id);
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Hapus ulasan ini?")) return;
    const updatedReviews = (formData.googleReviews || []).filter((r: any) => r.id !== id);
    setFormData((prev) => ({ ...prev, googleReviews: updatedReviews }));
    
    // Save to Supabase
    try {
      const { data: existingData, error: selectError } = await supabase
        .from('perusahaan')
        .select('*')
        .single();
      
      if (selectError && selectError.code !== 'PGRST116') {
        console.error("Error checking existing perusahaan:", selectError);
        alert("Gagal menghapus ulasan!");
        return;
      }
      
      const payload = {
        google_reviews: updatedReviews,
        updated_at: new Date().toISOString(),
      };
      
      if (existingData) {
        const { error: updateError } = await supabase
          .from('perusahaan')
          .update(payload)
          .eq('id', existingData.id);
        
        if (updateError) {
          console.error("Error updating perusahaan:", updateError);
          alert("Gagal menghapus ulasan!");
          return;
        }
      } else {
        const { error: insertError } = await supabase
          .from('perusahaan')
          .insert(payload);
        
        if (insertError) {
          console.error("Error inserting perusahaan:", insertError);
          alert("Gagal menghapus ulasan!");
          return;
        }
      }
    } catch (error) {
      console.error("Error deleting review:", error);
    }
    
    if (editingReviewId === id) {
      setReviewForm({ name: "", project: "", review: "", rating: 5, photoPreviews: [] });
      setEditingReviewId(null);
    }
    alert("Ulasan berhasil dihapus!");
  };

  const handleCancelReviewForm = () => {
    setReviewForm({ name: "", project: "", review: "", rating: 5, photoPreviews: [] });
    setEditingReviewId(null);
  };

  const handleSaveNilaiInti = async () => {
    setFormData((prev) => ({ ...prev, nilaiInti: editingNilaiInti }));
    
    // Save to Supabase
    try {
      const { data, error: selectError } = await supabase
        .from('perusahaan')
        .select('*')
        .single();
      
      if (selectError && selectError.code !== 'PGRST116') {
        console.error("Error checking existing perusahaan:", selectError);
        alert("Gagal menyimpan nilai inti!");
        return;
      }
      
      const payload = {
        nilai_inti: editingNilaiInti,
        updated_at: new Date().toISOString(),
      };
      
      if (data) {
        const { error: updateError } = await supabase
          .from('perusahaan')
          .update(payload)
          .eq('id', data.id);
        
        if (updateError) {
          console.error("Error updating perusahaan:", updateError);
          alert("Gagal menyimpan nilai inti!");
          return;
        }
      } else {
        const { error: insertError } = await supabase
          .from('perusahaan')
          .insert(payload);
        
        if (insertError) {
          console.error("Error inserting perusahaan:", insertError);
          alert("Gagal menyimpan nilai inti!");
          return;
        }
      }
    } catch (error) {
      console.error("Error saving nilai inti:", error);
    }
    
    setIsEditingNilaiInti(false);
  };

  const handleCancelNilaiInti = () => {
    setIsEditingNilaiInti(false);
  };

  const handleStartEditNilaiInti = () => {
    setEditingNilaiInti(JSON.parse(JSON.stringify(formData.nilaiInti || [])));
    setIsEditingNilaiInti(true);
  };

  const handleStartEditReviews = () => {
    setIsEditingReviews(true);
  };

  const handleCancelReviews = () => {
    setIsEditingReviews(false);
    setReviewForm({ name: "", project: "", review: "", rating: 5, photoPreviews: [] });
    setEditingReviewId(null);
  };

  const sections = [
    { id: "profil", label: "Profil Perusahaan" },
    { id: "visi-misi", label: "Visi & Misi" },
    { id: "nilai-inti", label: "Google Reviews" },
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
          {!isEditing && activeSection !== "nilai-inti" && (
            <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">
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
              <ProfilSection
                isEditing={isEditing}
                formData={formData}
                setFormData={setFormData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                onEdit={() => setIsEditing(true)}
              />
            )}

            {activeSection === "visi-misi" && (
              <VisiMisiSection
                isEditing={isEditing}
                formData={formData}
                setFormData={setFormData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                onEdit={() => setIsEditing(true)}
              />
            )}

            {activeSection === "nilai-inti" && (
                        <NilaiIntiSection
                          formData={formData}
                          setFormData={setFormData}
                          reviewForm={reviewForm}
                          setReviewForm={setReviewForm}
                          fileInputRef={fileInputRef}
                          handlePhotoChange={handlePhotoChange}
                          removePhoto={removePhoto}
                          handleSubmitReview={handleSubmitReview}
                          handleEditReview={handleEditReview}
                          handleDeleteReview={handleDeleteReview}
                          editingReviewId={editingReviewId}
                          setEditingReviewId={setEditingReviewId}
                          handleCancelReviewForm={handleCancelReviewForm}
                          isEditingNilaiInti={isEditingNilaiInti}
                          isEditingReviews={isEditingReviews}
                          handleStartEditNilaiInti={handleStartEditNilaiInti}
                          handleSaveNilaiInti={handleSaveNilaiInti}
                          handleCancelNilaiInti={handleCancelNilaiInti}
                          handleStartEditReviews={handleStartEditReviews}
                          handleCancelReviews={handleCancelReviews}
                        />
                      )}

            {activeSection === "struktur" && (
              <StrukturSection
                isEditing={isEditing}
                formData={formData}
                setFormData={setFormData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                onEdit={() => setIsEditing(true)}
              />
            )}

            {activeSection === "strategi" && (
              <StrategiSection
                isEditing={isEditing}
                formData={formData}
                setFormData={setFormData}
                onSave={handleSave}
                onCancel={() => setIsEditing(false)}
                onEdit={() => setIsEditing(true)}
                handleAddStrategi={handleAddStrategi}
                handleDeleteStrategi={handleDeleteStrategi}
              />
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

// ============ Sub Components ============

interface SectionProps {
  isEditing: boolean;
  formData: Record<string, any>;
  setFormData: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  onSave: () => void;
  onCancel: () => void;
  onEdit: () => void;
}

const ProfilSection: React.FC<SectionProps> = ({ isEditing, formData, setFormData, onSave, onCancel, onEdit }) => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-slate-900">Profil Perusahaan</h2>
    {isEditing ? (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Judul</label>
          <input type="text" value={formData.judul || ""} onChange={(e) => setFormData((prev) => ({ ...prev, judul: e.target.value }))} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Subtitle</label>
          <textarea value={formData.subtitle || ""} onChange={(e) => setFormData((prev) => ({ ...prev, subtitle: e.target.value }))} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
          <textarea value={formData.konten || ""} onChange={(e) => setFormData((prev) => ({ ...prev, konten: e.target.value }))} rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
        </div>
        <div className="flex justify-end space-x-3">
          <button onClick={onSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Simpan Perubahan</button>
          <button onClick={onCancel} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">Batal</button>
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
            <p className="text-slate-600">{formData.subtitle || "Mengenal lebih dekat sejarah, visi misi, struktur organisasi."}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Konten Sejarah</label>
            <p className="text-slate-600">{formData.konten || "CV HANYA SATU KATA didirikan dengan tekad sederhana."}</p>
          </div>
          <button onClick={onEdit} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Edit Konten</button>
        </div>
      </div>
    )}
  </div>
);

const VisiMisiSection: React.FC<SectionProps> = ({ isEditing, formData, setFormData, onSave, onCancel, onEdit }) => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-slate-900">Visi & Misi</h2>
    {isEditing ? (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Visi</label>
          <textarea value={formData.visi || ""} onChange={(e) => setFormData((prev) => ({ ...prev, visi: e.target.value }))} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
          <textarea value={formData.misi || ""} onChange={(e) => setFormData((prev) => ({ ...prev, misi: e.target.value }))} rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
        </div>
        <div className="flex justify-end space-x-3">
          <button onClick={onSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Simpan Perubahan</button>
          <button onClick={onCancel} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">Batal</button>
        </div>
      </div>
    ) : (
      <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-4">Preview Konten Visi & Misi</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Visi</label>
            <p className="text-slate-600">{formData.visi || "Menjadi penyedia jasa konstruksi yang paling kredibel."}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Misi</label>
            <p className="text-slate-600">{formData.misi || "1. Konsistensi Janji Teknis"}</p>
          </div>
          <button onClick={onEdit} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Edit Konten</button>
        </div>
      </div>
    )}
  </div>
);

interface NilaiIntiSectionProps {
  formData: Record<string, any>;
  setFormData: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  reviewForm: { name: string; project: string; review: string; rating: number; photoPreviews: string[] };
  setReviewForm: React.Dispatch<React.SetStateAction<{ name: string; project: string; review: string; rating: number; photoPreviews: string[] }>>;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handlePhotoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  removePhoto: (index: number) => void;
  handleSubmitReview: (e: React.FormEvent) => void;
  handleEditReview: (review: any) => void;
  handleDeleteReview: (id: string) => void;
  editingReviewId: string | null;
  setEditingReviewId: React.Dispatch<React.SetStateAction<string | null>>;
  handleCancelReviewForm: () => void;
  isEditingNilaiInti: boolean;
  isEditingReviews: boolean;
  handleStartEditNilaiInti: () => void;
  handleSaveNilaiInti: () => void;
  handleCancelNilaiInti: () => void;
  handleStartEditReviews: () => void;
  handleCancelReviews: () => void;
}

const NilaiIntiSection: React.FC<NilaiIntiSectionProps> = ({
  formData, setFormData,
  reviewForm, setReviewForm, fileInputRef, handlePhotoChange, removePhoto,
  handleSubmitReview, handleEditReview, handleDeleteReview, editingReviewId, setEditingReviewId, handleCancelReviewForm,
  isEditingNilaiInti, isEditingReviews, handleStartEditNilaiInti, handleSaveNilaiInti, handleCancelNilaiInti,
  handleStartEditReviews, handleCancelReviews
}) => {
  const reviews: any[] = formData.googleReviews || [];

  // Local state for editing 6 Nilai Inti (independent from Google Reviews editing)
  const [editingNilaiInti, setEditingNilaiInti] = useState<any[]>([]);

  const nilaiInti = formData.nilaiInti || [
    { id: 1, title: "Integritas Mutlak", desc: "Satu kata dengan perbuatan." },
    { id: 2, title: "Mutu Tanpa Tawar", desc: "Standar kualitas tertinggi." },
    { id: 3, title: "Tepat Waktu", desc: "Proyek selesai sesuai jadwal." },
    { id: 4, title: "Kepercayaan", desc: "Hubungan jangka panjang berbasis kepercayaan." },
    { id: 5, title: "Inovasi Berkelanjutan", desc: "Terus belajar dan mengadopsi solusi terbaik." },
    { id: 6, title: "Tim yang Solid", desc: "Setiap anggota tim saling mendukung." },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-slate-900">Google Reviews</h2>

      {/* ========== KARTU 1: NILAI INTI ========== */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Nilai Inti Perusahaan</h3>
          {!isEditingNilaiInti ? (
            <button
              onClick={handleStartEditNilaiInti}
              className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Edit Konten
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSaveNilaiInti}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Simpan
              </button>
              <button
                onClick={handleCancelNilaiInti}
                className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        {isEditingNilaiInti ? (
          /* ---- MODE EDIT NILAI INTI ---- */
          <div className="p-6 space-y-4">
            <p className="text-xs text-slate-500 bg-blue-50 border border-blue-200 rounded-lg p-3">
              Edit judul dan deskripsi keenam nilai inti. Perubahan disimpan ke Supabase dan akan tampil di halaman publik.
            </p>
            {editingNilaiInti.map((item, idx) => (
              <div key={item.id} className="bg-slate-50 rounded-lg p-4">
                <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">
                  Nilai Inti #{idx + 1}
                </label>
                <input
                  type="text"
                  value={item.title || ""}
                  onChange={(e) => {
                    const updated = [...editingNilaiInti];
                    updated[idx] = { ...updated[idx], title: e.target.value };
                    setEditingNilaiInti(updated);
                  }}
                  className="w-full px-3 py-2 mb-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 text-sm font-bold"
                  placeholder="Judul Nilai Inti"
                />
                <textarea
                  value={item.desc || ""}
                  onChange={(e) => {
                    const updated = [...editingNilaiInti];
                    updated[idx] = { ...updated[idx], desc: e.target.value };
                    setEditingNilaiInti(updated);
                  }}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 text-sm resize-none"
                  placeholder="Deskripsi"
                />
              </div>
            ))}
          </div>
        ) : (
          /* ---- MODE VIEW NILAI INTI ---- */
          <div className="p-6">
            <p className="text-sm text-slate-500 mb-4">Enam nilai inti sebagai fondasi perusahaan:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nilaiInti.map((item: any, idx: number) => (
                <div key={item.id} className="flex items-start gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                  <span className="text-sky-600 font-black text-lg flex-shrink-0 w-7 h-7 flex items-center justify-center bg-sky-100 rounded-full">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ========== KARTU 2: GOOGLE REVIEWS ========== */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            Google Reviews — {reviews.length} Ulasan
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={async () => {
                try {
                  const { data, error } = await supabase
                    .from('perusahaan')
                    .select('*')
                    .single();
                  
                  if (error || !data) {
                    setFormData((prev) => ({ ...prev, googleReviews: [] }));
                    return;
                  }
                  
                  const reviews = Array.isArray(data.google_reviews) ? data.google_reviews : [];
                  setFormData((prev) => ({ ...prev, googleReviews: reviews }));
                } catch { /* ignore */ }
              }}
              className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-600 font-medium px-3 py-1.5 rounded-lg"
            >
              ↻ Refresh
            </button>
            {!isEditingReviews ? (
              <button
                onClick={handleStartEditReviews}
                className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Edit Reviews
              </button>
            ) : (
              <button
                onClick={handleCancelReviews}
                className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Selesai
              </button>
            )}
          </div>
        </div>

        {isEditingReviews ? (
          /* ---- MODE EDIT GOOGLE REVIEWS ---- */
          <div className="p-6 space-y-4">
            {/* Review Form */}
            <div className="bg-gradient-to-br from-sky-50 to-white border-2 border-sky-200 rounded-xl p-5 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center">
                  {editingReviewId ? <MessageSquare className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
                <h4 className="font-bold text-slate-900">{editingReviewId ? "Edit Ulasan" : "Tambah Ulasan Baru"}</h4>
                {editingReviewId && (
                  <button onClick={handleCancelReviewForm} className="ml-auto text-xs text-slate-500 hover:text-red-500">Batal edit</button>
                )}
              </div>
              <form onSubmit={handleSubmitReview} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Penilaian Bintang</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setReviewForm((p) => ({ ...p, rating: star }))} className="transition-transform hover:scale-110">
                        <Star className={`w-5 h-5 ${star <= reviewForm.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-sky-600">{reviewForm.rating}.0 / 5.0</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
                    <input type="text" required value={reviewForm.name} onChange={(e) => setReviewForm((p) => ({ ...p, name: e.target.value }))} placeholder="Nama pengulas" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Proyek / Layanan</label>
                    <input type="text" value={reviewForm.project} onChange={(e) => setReviewForm((p) => ({ ...p, project: e.target.value }))} placeholder="Contoh: Pembangunan Gedung" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Ulasan *</label>
                  <textarea required rows={3} value={reviewForm.review} onChange={(e) => setReviewForm((p) => ({ ...p, review: e.target.value }))} placeholder="Ceritakan pengalaman..." className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Foto (Maks. 5)</label>
                  <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handlePhotoChange} className="hidden" />
                  {reviewForm.photoPreviews.length > 0 && (
                    <div className="grid grid-cols-5 gap-2 mb-2">
                      {reviewForm.photoPreviews.map((src, i) => (
                        <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                          <img src={src} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                          <button type="button" onClick={() => removePhoto(i)} className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5 opacity-80 hover:opacity-100">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {reviewForm.photoPreviews.length < 5 && (
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full border-2 border-dashed border-slate-300 hover:border-sky-400 rounded-lg py-2 flex items-center justify-center gap-2 text-xs text-slate-500 hover:text-sky-600 transition-colors">
                      <Camera className="w-4 h-4" /> Upload Foto
                    </button>
                  )}
                </div>
                <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm py-2.5 rounded-lg flex items-center justify-center gap-2">
                  <Send className="w-3.5 h-3.5" />
                  {editingReviewId ? "Perbarui Ulasan" : "Tambah Ulasan"}
                </button>
              </form>
            </div>

            {/* Reviews List */}
            {reviews.length > 0 ? (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-700">Daftar Ulasan ({reviews.length})</h4>
                {reviews.map((r) => (
                  <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                          {(r.name || "?").charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-900">{r.name}</p>
                          <p className="text-xs text-sky-600 font-medium">{r.project || "-"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3.5 h-3.5 ${s <= (r.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                          ))}
                        </div>
                        <div className="flex gap-1">
                          <button onClick={() => handleEditReview(r)} className="text-xs text-sky-600 hover:text-sky-800 hover:underline px-2 py-1 rounded border border-sky-200 hover:bg-sky-50">Edit</button>
                          <button onClick={() => handleDeleteReview(r.id)} className="text-xs text-red-500 hover:text-red-700 hover:underline px-2 py-1 rounded border border-red-200 hover:bg-red-50">Hapus</button>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">{r.review}</p>
                    {r.photos && r.photos.length > 0 && (
                      <div className="flex gap-1.5 mt-2">
                        {r.photos.map((photo: string, idx: number) => (
                          <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className="w-12 h-12 object-cover rounded-lg border border-slate-200" />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 text-center">
                <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">Belum ada ulasan. Tambahkan ulasan pertama di atas.</p>
              </div>
            )}
          </div>
        ) : (
          /* ---- MODE VIEW GOOGLE REVIEWS ---- */
          <div className="p-6">
            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.slice(0, 3).map((r) => (
                  <div key={r.id} className="bg-white border-2 border-sky-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                          {(r.name || "?").charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-900">{r.name}</p>
                          {r.project && <p className="text-xs text-sky-600 font-medium">{r.project}</p>}
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-4 h-4 ${s <= (r.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{r.review}</p>
                    {r.photos && r.photos.length > 0 && (
                      <div className="flex gap-2 mt-3">
                        {r.photos.map((photo: string, idx: number) => (
                          <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className="w-16 h-16 object-cover rounded-lg border border-slate-200" />
                        ))}
                      </div>
                    )}
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                      <ThumbsUp className="w-3 h-3 text-sky-600" />
                      <span>Ulasan tampil di halaman publik</span>
                    </div>
                  </div>
                ))}
                {reviews.length > 3 && (
                  <p className="text-center text-sm text-slate-500">+ {reviews.length - 3} ulasan lainnya</p>
                )}
              </div>
            ) : (
              <div className="bg-gradient-to-br from-slate-50 to-white border-2 border-sky-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900">Belum Ada Ulasan Google</h3>
                </div>
                <p className="text-xs text-slate-500">Klik "Edit Reviews" untuk menambahkan ulasan, atau ulasan akan muncul di sini setelah dikirim melalui halaman publik.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const StrukturSection: React.FC<SectionProps> = ({ isEditing, formData, setFormData, onSave, onCancel, onEdit }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      // Check file size (recommend under 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file terlalu besar. Maksimal 5MB.");
        return;
      }
  
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        setFormData((prev) => ({
          ...prev,
          strukturImage: base64,
        }));
        
        // Auto-save immediately when image is uploaded
        try {
          const { data, error: selectError } = await supabase
            .from('perusahaan')
            .select('*')
            .single();
          
          const payload = {
            struktur_image: base64,
            struktur_title: formData.strukturTitle || "SUSUNAN PENGURUS",
            struktur_subtitle: formData.strukturSubtitle || "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
            updated_at: new Date().toISOString(),
          };
          
          if (selectError && selectError.code !== 'PGRST116') {
            console.error("Error checking existing perusahaan:", selectError);
            return;
          }
          
          if (data) {
            const { error: updateError } = await supabase
              .from('perusahaan')
              .update(payload)
              .eq('id', data.id);
            
            if (updateError) {
              console.error("Error updating perusahaan:", updateError);
              alert("Gagal menyimpan gambar!");
              return;
            }
          } else {
            const { error: insertError } = await supabase
              .from('perusahaan')
              .insert(payload);
            
            if (insertError) {
              console.error("Error inserting perusahaan:", insertError);
              alert("Gagal menyimpan gambar!");
              return;
            }
          }
          
          alert("Gambar berhasil diunggah dan disimpan otomatis!");
        } catch (error) {
          console.error("Error saving struktur image:", error);
        }
      };
      reader.readAsDataURL(file);
    };

  const removeImage = async () => {
    setFormData((prev) => ({
      ...prev,
      strukturImage: "",
    }));
    
    try {
      const { data, error: selectError } = await supabase
        .from('perusahaan')
        .select('*')
        .single();
      
      if (selectError && selectError.code !== 'PGRST116') {
        console.error("Error checking existing perusahaan:", selectError);
        return;
      }
      
      const payload = {
        struktur_image: "",
        updated_at: new Date().toISOString(),
      };
      
      if (data) {
        const { error: updateError } = await supabase
          .from('perusahaan')
          .update(payload)
          .eq('id', data.id);
        
        if (updateError) {
          console.error("Error updating perusahaan:", updateError);
          return;
        }
      }
    } catch (error) {
      console.error("Error removing struktur image:", error);
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Upload Gambar Bagan Struktur Organisasi</h2>
          <p className="text-xs text-slate-500 mt-1">
            Unggah gambar bagan struktur/susunan pengurus lengkap. Gambar ini akan langsung tampil di halaman publik.
          </p>
        </div>
        {!isEditing && (
          <button onClick={onEdit} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
            Edit / Ganti Gambar
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-5 bg-white border border-slate-200 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Judul Bagian</label>
              <input
                type="text"
                value={formData.strukturTitle || ""}
                onChange={(e) => setFormData((prev) => ({ ...prev, strukturTitle: e.target.value }))}
                placeholder="SUSUNAN PENGURUS"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Sub Judul / Keterangan</label>
              <input
                type="text"
                value={formData.strukturSubtitle || ""}
                onChange={(e) => setFormData((prev) => ({ ...prev, strukturSubtitle: e.target.value }))}
                placeholder="Struktur Kepengurusan & Organisasi CV Hanya Satu Kata"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              File Gambar Bagan Struktur (PNG, JPG, WEBP)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {formData.strukturImage ? (
              <div className="space-y-4">
                <div className="relative border-2 border-dashed border-sky-300 rounded-xl p-3 bg-slate-50 overflow-hidden flex flex-col items-center">
                  <img
                    src={formData.strukturImage}
                    alt="Bagan Struktur Organisasi"
                    className="max-h-[500px] w-auto max-w-full object-contain rounded-lg shadow-sm"
                  />
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5"
                    >
                      <Camera className="w-3.5 h-3.5" /> Ganti Gambar
                    </button>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus Gambar
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 hover:border-sky-500 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer bg-slate-50/60 hover:bg-sky-50/40 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mb-3">
                  <Camera className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-slate-800">Klik di sini untuk upload gambar struktur organisasi</p>
                <p className="text-xs text-slate-500 mt-1">Mendukung format PNG, JPG, JPEG, WEBP (Maksimal 5MB)</p>
                <button
                  type="button"
                  className="mt-4 bg-sky-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-sky-700 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Pilih File Gambar
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
            <button
              onClick={onSave}
              className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 shadow-sm"
            >
              Simpan Perubahan
            </button>
            <button
              onClick={onCancel}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm"
            >
              Batal
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 text-base">{formData.strukturTitle || "SUSUNAN PENGURUS"}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{formData.strukturSubtitle || "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata"}</p>
          </div>

          {formData.strukturImage ? (
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center shadow-sm">
              <img
                src={formData.strukturImage}
                alt="Bagan Struktur Organisasi"
                className="max-h-[600px] w-auto max-w-full object-contain rounded-lg"
              />
              <div className="w-full mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  ✓ Gambar struktur organisasi aktif dan ditampilkan di panel publik
                </span>
                <button
                  onClick={onEdit}
                  className="text-sky-600 hover:text-sky-700 font-medium hover:underline flex items-center gap-1"
                >
                  <Camera className="w-3.5 h-3.5" /> Ganti Gambar
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                <Camera className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-slate-700 text-sm">Belum Ada Gambar Struktur</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Halaman publik saat ini menampilkan bagan default. Silakan klik tombol "Edit / Ganti Gambar" untuk mengunggah gambar bagan struktur resmi perusahaan Anda.
              </p>
              <button
                onClick={onEdit}
                className="mt-4 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-xs font-semibold"
              >
                Upload Gambar Sekarang
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface StrategiSectionProps extends SectionProps {
  handleAddStrategi: () => void;
  handleDeleteStrategi: (id: number) => void;
}

const StrategiSection: React.FC<StrategiSectionProps> = ({ isEditing, formData, setFormData, onSave, onCancel, onEdit, handleAddStrategi, handleDeleteStrategi }) => (
  <div className="space-y-4">
    <h2 className="text-lg font-bold text-slate-900">Strategi Bisnis</h2>
    {isEditing ? (
      <div className="space-y-4">
        <div className="mb-4">
          <button onClick={handleAddStrategi} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-2 rounded-lg text-sm font-medium">
            + Tambah Strategi
          </button>
        </div>
        {formData.strategi && formData.strategi.map((item: any) => (
          <div key={item.id} className="bg-slate-50 p-4 rounded-lg mb-3">
            <div className="flex justify-between items-start mb-2 gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700">Judul Strategi</label>
                <input type="text" value={item.title || ""} onChange={(e) => { setFormData((prev) => ({ ...prev, strategi: prev.strategi.map((i: any) => i.id === item.id ? { ...i, title: e.target.value } : i) })); }} className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700">Deskripsi</label>
                <textarea value={item.desc || ""} onChange={(e) => { setFormData((prev) => ({ ...prev, strategi: prev.strategi.map((i: any) => i.id === item.id ? { ...i, desc: e.target.value } : i) })); }} rows={3} className="w-full px-3 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 resize-none" />
              </div>
            </div>
            <button onClick={() => handleDeleteStrategi(item.id)} className="text-red-500 hover:text-red-700 hover:underline mt-2">Hapus</button>
          </div>
        ))}
        <div className="flex justify-end space-x-3 mt-4">
          <button onClick={onSave} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Simpan Perubahan</button>
          <button onClick={onCancel} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium">Batal</button>
        </div>
      </div>
    ) : (
      <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-4">Preview Konten Strategi Bisnis</h3>
        <p className="text-sm text-slate-600 mb-4">Tiga strategi: Kualitas Tanpa Kompromi, Efisiensi Biaya Proyek, Pengembangan SDM Berkelanjutan</p>
        <button onClick={onEdit} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium">Edit Strategi</button>
      </div>
    )}
  </div>
);

export default AdminPerusahaan;