"use client";

import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Eye, ShieldCheck, Lightbulb, ScrollText, Users, Star, MessageSquare, ThumbsUp, Send, Camera, X, Network, Briefcase, Home as HomeIcon, ChevronRight, Building2, HardHat, Handshake } from "lucide-react";
import { showSuccess } from "@/utils/toast";

type SectionView = "all" | "profil" | "struktur" | "visi-misi" | "strategi" | "penghargaan";

const Perusahaan: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [reviewForm, setReviewForm] = useState({ name: "", project: "", review: "", rating: 5 });
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [activeView, setActiveView] = useState<SectionView>("all");
  const [reviews, setReviews] = useState<{ id: number; name: string; project: string; review: string; rating: number; photos: string[] }[]>([
    { id: 1, name: "Budi Santoso", project: "Proyek Pembangunan Gedung Kantor", review: "PT Hanya Satu Kata sangat profesional dalam menangani proyek kami. Hasil kerja sesuai spesifikasi dan tepat waktu.", rating: 5, photos: [] },
    { id: 2, name: "Siti Rahayu", project: "Pengadaan Material Konstruksi", review: "Kualitas material yang supplied sangat bagus dan sesuai standar SNI. Pengiriman tepat waktu, sangat merekomendasikan!", rating: 5, photos: [] },
    { id: 3, name: "Ahmad Fauzi", project: "Sertifikasi SKK Tenaga Kerja", review: "Proses sertifikasi berjalan lancar, asesor profesional, dan hasilnya cepat keluar. Terima kasih HSK!", rating: 4, photos: [] },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Read view from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const view = params.get("view") as SectionView | null;
    if (view) {
      setActiveView(view);
      // Scroll to section after state updates
      setTimeout(() => {
        const el = document.getElementById(view);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setActiveView("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.search]);

  const handleViewChange = (view: SectionView) => {
    setActiveView(view);
    if (view === "all") {
      navigate("/perusahaan", { replace: true });
    } else {
      navigate(`/perusahaan?view=${view}`, { replace: true });
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    if (photos.length + newFiles.length > 5) { showSuccess("Maksimal 5 foto saja"); return; }
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
    setPhotos((prev) => [...prev, ...newFiles]);
    setPhotoPreviews((prev) => [...prev, ...newPreviews]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPhotoPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.review) { showSuccess("Mohon isi nama dan ulasan Anda"); return; }
    setReviews([{ id: Date.now(), ...reviewForm, photos: photoPreviews }, ...reviews]);
    setReviewForm({ name: "", project: "", review: "", rating: 5 });
    setPhotos([]); setPhotoPreviews([]);
    showSuccess("Terima kasih! Ulasan Anda telah berhasil ditampilkan");
  };

  const isShowing = (section: SectionView) => activeView === "all" || activeView === section;
  const isProfileView = activeView === "profil" || activeView === "all";

  return (
    <PageLayout>
      <section id="profil">
        <PageHeader
          title="Profil Perusahaan"
          subtitle="Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian PT Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya."
          breadcrumb="PERUSAHAAN"
        />
      </section>

      {/* Quick Nav Tabs - Always visible */}
      <div className="bg-white border-b border-slate-200 sticky top-12 z-30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none">
            {[
              { id: "all" as SectionView, label: "Semua", icon: Briefcase },
              { id: "profil" as SectionView, label: "Profil & Sejarah", icon: Users },
              { id: "visi-misi" as SectionView, label: "Visi Misi", icon: Eye },
              { id: "struktur" as SectionView, label: "Struktur Organisasi", icon: Network },
              { id: "strategi" as SectionView, label: "Strategi Bisnis", icon: Lightbulb },
              { id: "penghargaan" as SectionView, label: "Penghargaan", icon: Star },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleViewChange(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeView === tab.id
                    ? "bg-sky-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SEJARAH & PROFIL */}
      {isShowing("profil") && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">SEJARAH KAMI</span>
                <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 leading-snug">
                  Membangun Legacy Kualitas & Kepercayaan Sejak Awal Berdiri
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mt-4">
                  <strong>PT HANYA SATU KATA</strong> didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional. Bermula dari tim kecil yang berdedikasi tinggi di Banda Aceh, kini kami telah melayani berbagai proyek infrastruktur strategis di wilayah Indonesia.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mt-3">
                  Setiap proyek bukan sekadar struktur fisik, melainkan juga tentang dampak sosial dan ekonomi bagi masyarakat sekitar. Karena itu, kami menerapkan standar mutu K3 tertinggi, menggunakan material bersertifikat SNI, dan memberdayakan sumber daya manusia lokal di setiap pekerjaan.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {["Berpengalaman", "Terpercaya", "Bersertifikat"].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <ScrollText className="w-5 h-5 text-sky-200" />
                    <h3 className="font-bold text-sm uppercase tracking-wider text-sky-200">Legalitas Perusahaan</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0" />
                      <p className="text-xs text-sky-100 leading-relaxed">
                        <strong className="text-white">Akta Pendirian:</strong> No. 05 pada <strong className="text-white">07 Januari 2019</strong> — tekad bulat di awal tahun untuk memulai langkah usaha yang terarah.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0" />
                      <p className="text-xs text-sky-100 leading-relaxed">
                        <strong className="text-white">Perubahan Terbaru:</strong> No. 08 pada <strong className="text-white">08 Juli 2026</strong> — kematangan operasional dan regenerasi kepemimpinan.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0" />
                      <p className="text-xs text-sky-100 leading-relaxed">
                        <strong className="text-white">Fokus Layanan:</strong> Pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi ketepatan komitmen dan konsistensi operasional.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-5 h-5 text-sky-600" />
                    <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Filosofi Nama</h3>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Hanya Satu Kata</strong> — mengakar pada prinsip integritas <em>"satunya kata dengan perbuatan"</em> (konsistensi) serta komitmen mutlak (<em>single commitment</em>). Sekali janji kualitas dan batas waktu disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya tanpa kompromi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* VISI MISI */}
      {isShowing("visi-misi") && (
        <section id="visi-misi" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">VISI & MISI</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Fondasi yang Membawa Arah</h2>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>
            <div className="max-w-4xl mx-auto mb-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-5">
                  <Eye className="w-7 h-7" />
                </div>
                <h3 className="font-sans font-bold text-lg text-slate-900 mb-3">Visi</h3>
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi."
                </p>
              </div>
            </div>
            <div className="max-w-4xl mx-auto">
              <h3 className="font-sans font-bold text-base text-slate-700 text-center mb-6 uppercase tracking-wider">Misi Kami</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { num: "01", title: "Konsistensi Janji Teknis", desc: "Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten." },
                  { num: "02", title: "Tepat Mutu, Volume & Waktu", desc: "Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu tanpa kompromi kualitas." },
                  { num: "03", title: "Kultur Tim Disiplin", desc: "Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi di setiap aspek." },
                ].map((m, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-4xl font-black text-sky-600/20 mb-3">{m.num}</div>
                    <h4 className="font-bold text-slate-900 mb-2 text-sm">{m.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* GOOGLE REVIEWS */}
      {isShowing("visi-misi") && (
        <section id="google-reviews" className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit">
                <Star className="w-3 h-3 fill-sky-600" /> GOOGLE REVIEW
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Apa Kata Klien Kami?</h2>
              <p className="text-sm text-slate-600 mt-3">Bagikan pengalaman Anda bekerja sama dengan PT Hanya Satu Kata</p>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-slate-50 to-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900">Berikan Ulasan Anda</h3>
                </div>
                <p className="text-xs text-slate-500 mb-6">Pendapat Anda sangat berarti untuk peningkatan layanan kami</p>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Penilaian</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: star })} className="transition-transform hover:scale-110">
                          <Star className={`w-7 h-7 ${star <= reviewForm.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-bold text-sky-600">{reviewForm.rating}.0 / 5.0</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Nama Lengkap *</label>
                    <input type="text" required value={reviewForm.name} onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })} placeholder="Masukkan nama Anda" className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Proyek / Layanan</label>
                    <input type="text" value={reviewForm.project} onChange={(e) => setReviewForm({ ...reviewForm, project: e.target.value })} placeholder="Cth: Pembangunan Gedung, Pengadaan Material, dll" className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Ulasan Anda *</label>
                    <textarea required rows={4} value={reviewForm.review} onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })} placeholder="Ceritakan pengalaman Anda bekerja dengan kami..." className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Lampirkan Foto <span className="text-slate-400 font-normal">(Maks. 5 foto)</span></label>
                    <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handlePhotoChange} className="hidden" />
                    {photoPreviews.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-3">
                        {photoPreviews.map((src, i) => (
                          <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border-2 border-sky-200 bg-slate-100">
                            <img src={src} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                            <button type="button" onClick={() => removePhoto(i)} className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-90 group-hover:opacity-100 transition-opacity shadow-md">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    {photoPreviews.length < 5 && (
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full border-2 border-dashed border-sky-300 hover:border-sky-500 bg-sky-50/50 hover:bg-sky-50 rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors group">
                        <div className="w-10 h-10 rounded-full bg-sky-100 group-hover:bg-sky-200 text-sky-600 flex items-center justify-center transition-colors">
                          <Camera className="w-5 h-5" />
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-bold text-sky-700">Klik untuk upload foto</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">JPG, PNG (Maks. 5 foto)</p>
                        </div>
                      </button>
                    )}
                    {photoPreviews.length >= 5 && <p className="text-[11px] text-amber-600 font-medium mt-2 text-center">✓ Batas maksimal 5 foto tercapai</p>}
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-bold text-sm py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg">
                    <Send className="w-4 h-4" /> Kirim Ulasan {photoPreviews.length > 0 && `(${photoPreviews.length} foto)`}
                  </button>
                  <div className="flex items-center justify-center gap-2 pt-2 text-xs text-slate-500">
                    <ThumbsUp className="w-3 h-3" />
                    <span>Ulasan dan foto akan ditinjau sebelum dipublikasikan</span>
                  </div>
                </form>
              </div>
            </div>
            {reviews.length > 0 && (
              <div className="mt-12 max-w-2xl mx-auto">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-sky-600" /> Ulasan Terbaru
                    </h3>
                    <span className="text-xs text-slate-500">{reviews.length} ulasan</span>
                  </div>
                  <div className="space-y-3 max-h-[400px] overflow-y-auto">
                    {reviews.map((r) => (
                      <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">{r.name.charAt(0)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <h4 className="font-bold text-sm text-slate-900">{r.name}</h4>
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                                ))}
                              </div>
                            </div>
                            {r.project && <p className="text-[11px] text-sky-600 font-semibold mt-0.5">{r.project}</p>}
                            <p className="text-xs text-slate-600 leading-relaxed mt-2">{r.review}</p>
                            {r.photos && r.photos.length > 0 && (
                              <div className="flex gap-2 mt-3 overflow-x-auto">
                                {r.photos.map((photo, idx) => (
                                  <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className="w-16 h-16 object-cover rounded-lg border border-slate-200 flex-shrink-0" />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* STRUKTUR ORGANISASI - OUR TEAM */}
      {isShowing("struktur") && (
        <section id="struktur" className="bg-white">
          {/* Top Header Bar with Logo */}
          <div className="bg-white border-b border-slate-200">
            <div className="container mx-auto max-w-7xl px-4 py-5 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg border-2 border-blue-900 flex items-center justify-center relative">
                  <span className="text-blue-900 font-black text-sm">HK</span>
                </div>
                <div>
                  <h3 className="text-blue-900 font-black text-lg sm:text-xl leading-tight">CV HANYA SATU KATA</h3>
                  <p className="text-slate-500 text-[10px] sm:text-xs tracking-widest font-semibold">SOLUSI KONSTRUKSI TERPERCAYA</p>
                </div>
              </div>
              <div className="text-right">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-blue-900 tracking-tight">OUR TEAM</h1>
                <div className="flex items-center justify-end gap-2 mt-1 text-xs sm:text-sm">
                  <span className="text-slate-600">Home</span>
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  <span className="text-blue-700 font-semibold">Our Team</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Section */}
          <div
            className="relative w-full bg-cover bg-center"
            style={{
              backgroundImage: `url('/images/our-team-header.jpeg')`,
              height: '420px',
            }}
          />

          <div className="container mx-auto max-w-7xl px-4 py-12 sm:py-16">
            {/* Susunan Pengurus Header */}
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="flex-1 h-px bg-slate-300 max-w-[200px]" />
              <div className="bg-blue-900 text-white px-6 py-2 rounded font-bold text-sm sm:text-base tracking-wider">
                SUSUNAN PENGURUS:
              </div>
              <div className="flex-1 h-px bg-slate-300 max-w-[200px]" />
            </div>

            {/* Team Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-10">
              {[
                { name: "Mustafa Hamid", role: "Direktur", icon: "user-tie" },
                { name: "Mansur, S", role: "Wakil Direktur I", icon: "user" },
                { name: "Rieja Alfath Ramadhan", role: "Wakil Direktur II", icon: "user" },
                { name: "Maulana Fajri", role: "Komanditer", icon: "user" },
              ].map((p, i) => (
                <div key={i} className="text-center group">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center group-hover:border-blue-900 transition-colors">
                    {p.icon === "user-tie" ? (
                      <svg className="w-12 h-12 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="7" r="3" />
                        <path d="M12 14c-4 0-6 2-6 5v1h12v-1c0-3-2-5-6-5z" />
                        <path d="M9 14l3 3 3-3" strokeLinecap="round" />
                        <circle cx="12" cy="11" r="0.5" fill="currentColor" />
                      </svg>
                    ) : (
                      <svg className="w-12 h-12 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21v-1c0-3 3-5 8-5s8 2 8 5v1" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>
                  <p className="text-slate-600 text-sm mb-1">{p.role}</p>
                  <h4 className="text-blue-900 font-bold text-lg mb-2">{p.name}</h4>
                  <div className="w-16 h-0.5 bg-blue-900 mx-auto" />
                </div>
              ))}
            </div>
            <div className="mt-12">
              {/* Header Section with Background Image */}
              <div className="relative overflow-hidden rounded-2xl mb-12">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/images/susunan-pengurus-bg.png')`,
                  }}
                />
                <div className="absolute inset-0 bg-white/40" />
                <div className="relative z-10 py-16 sm:py-20 px-4 text-center">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-slate-900 mb-4 tracking-tight">
                    SUSUNAN PENGURUS
                  </h2>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <HomeIcon className="w-4 h-4 text-slate-700" />
                    <span className="text-slate-700 font-medium">Home</span>
                    <ChevronRight className="w-4 h-4 text-amber-500" />
                    <span className="text-amber-500 font-semibold">Susunan Pengurus</span>
                  </div>
                </div>
              </div>

              {/* Cards Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {[
                  { name: "Mustafa Hamid", role: "DIREKTUR", icon: Building2, color: "text-amber-500" },
                  { name: "Mansur, S", role: "WAKIL DIREKTUR I", icon: Users, color: "text-amber-500" },
                  { name: "Rieja Alfath Ramadhan", role: "WAKIL DIREKTUR II", icon: HardHat, color: "text-amber-500" },
                  { name: "Maulana Fajri", role: "KOMANDITER", icon: Handshake, color: "text-amber-500" },
                ].map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <div key={i} className="text-center group">
                      {/* Icon */}
                      <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                        <Icon className="w-20 h-20 stroke-[1.5] text-slate-800 group-hover:text-amber-500 transition-colors" />
                      </div>
                      {/* Role */}
                      <h4 className="font-serif font-bold text-base text-slate-900 uppercase tracking-wider mb-2">
                        {p.role}
                      </h4>
                      {/* Name */}
                      <p className="font-bold text-lg text-slate-800 mb-3">
                        ({p.name})
                      </p>
                      {/* Divider */}
                      <div className="w-16 h-0.5 bg-amber-500 mx-auto" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STRATEGI BISNIS */}
      {isShowing("strategi") && (
        <section id="strategi" className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">STRATEGY</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Strategi Bisnis Kami</h2>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { num: "01", title: "Kualitas Tanpa Kompromi", desc: "Setiap material, proses, dan hasil kerja melalui QC ketat berstandar nasional dan internasional." },
                { num: "02", title: "Efisiensi Biaya Proyek", desc: "Pengelolaan RAB yang transparan dan optimasi sumber daya untuk memberikan harga kompetitif." },
                { num: "03", title: "Pengembangan SDM Berkelanjutan", desc: "Investasi pelatihan dan sertifikasi berkelanjutan agar SDM selalu relevan dengan industri." },
              ].map((s, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-500 transition-all">
                  <div className="text-4xl font-black text-sky-600/20 mb-3">{s.num}</div>
                  <h3 className="font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PENGHARGAAN */}
      {isShowing("penghargaan") && (
        <section id="penghargaan" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto max-w-7xl px-4 text-center">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">ACHIEVEMENTS</span>
            <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 mb-10">Penghargaan & Legalitas Resmi</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {["Akta Pendirian PT", "NIB Resmi OSS", "SBU Konstruksi LPJK", "Lisensi LSP BNSP", "Sertifikat K3 Srategis", "ISO 9001:2015", "PWU Anak Perusahaan", "Tanda Daftar Perusahaan"].map((cert, i) => (
                <div key={i} className="bg-white p-5 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-sky-500 transition-colors shadow-sm">
                  <ShieldCheck className="w-7 h-7 text-sky-600" />
                  <span className="text-xs font-bold text-slate-800 text-center leading-tight">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
};

export default Perusahaan;
