"use client";

import React, { useEffect, useRef, useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Eye, ShieldCheck, Lightbulb, ScrollText, Users, Star, MessageSquare, ThumbsUp, Send, Camera, X, Trophy, Target, Handshake, Award } from "lucide-react";
import { showSuccess } from "@/utils/toast";

// Default SVG icons untuk setiap posisi
const defaultIcons: Record<string, React.ReactNode> = {
  "Direktur": (
    <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto">
      <path d="M16 56 L16 24 L32 12 L48 24 L48 56 Z" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <rect x="26" y="40" width="12" height="16" fill="#1e3a8a" />
      <line x1="20" y1="32" x2="44" y2="32" stroke="#1e3a8a" strokeWidth="2" />
      <line x1="20" y1="40" x2="44" y2="40" stroke="#1e3a8a" strokeWidth="2" />
      <line x1="26" y1="16" x2="26" y2="24" stroke="#1e3a8a" strokeWidth="2" />
      <line x1="38" y1="16" x2="38" y2="24" stroke="#1e3a8a" strokeWidth="2" />
      <rect x="30" y="20" width="4" height="6" fill="#38bdf8" />
    </svg>
  ),
  "Wakil Direktur I": (
    <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto">
      <circle cx="32" cy="22" r="10" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <path d="M14 56 Q14 38 32 38 Q50 38 50 56" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <path d="M28 48 L36 48 L34 56 L30 56 Z" fill="#1e3a8a" />
      <path d="M30 50 L34 50" stroke="#38bdf8" strokeWidth="2" />
    </svg>
  ),
  "Wakil Direktur II": (
    <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto">
      <path d="M10 36 L32 22 L54 36 L54 44 L10 44 Z" fill="#1e3a8a" />
      <path d="M14 40 L14 48 L50 48 L50 40" fill="none" stroke="#1e3a8a" strokeWidth="2" />
      <path d="M22 32 L22 40 L42 40 L42 32 Z" fill="#38bdf8" />
      <line x1="28" y1="34" x2="36" y2="34" stroke="#1e3a8a" strokeWidth="2" />
      <circle cx="32" cy="48" r="3" fill="#1e3a8a" />
    </svg>
  ),
  "Komanditer": (
    <svg viewBox="0 0 64 64" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto">
      <path d="M8 32 L20 28 L20 22 L26 22 L26 18 L38 18 L38 22 L44 22 L44 28 L56 32 L50 38 L48 36 L48 44 L40 44 L40 38 L24 38 L24 44 L16 44 L16 36 L14 38 Z" fill="#1e3a8a" />
      <path d="M22 28 L26 24 L38 24 L42 28" fill="none" stroke="#38bdf8" strokeWidth="2" />
      <path d="M20 30 L20 36 M44 30 L44 36" stroke="#1e3a8a" strokeWidth="3" />
      <line x1="32" y1="30" x2="32" y2="38" stroke="#1e3a8a" strokeWidth="2" />
    </svg>
  ),
};

const Perusahaan: React.FC = () => {
  const [reviewForm, setReviewForm] = useState({ name: "", project: "", review: "", rating: 5 });
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [reviews, setReviews] = useState<{ id: string; name: string; project: string; review: string; rating: number; photos: string[] }[]>([]);
  const [strukturData, setStrukturData] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load existing reviews from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("hsk_reviews");
        if (saved) {
          setReviews(JSON.parse(saved));
        }
      } catch {}
    }
  }, []);

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("hsk_reviews", JSON.stringify(reviews));
      } catch {}
    }
  }, [reviews]);

  // Load struktur data from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("hsk_struktur");
        if (saved) {
          setStrukturData(JSON.parse(saved));
        } else {
          // Default data jika belum ada di localStorage
          setStrukturData([
            { id: 1, title: "Direktur", name: "Mustafa Hamid", photo: "" },
            { id: 2, title: "Wakil Direktur I", name: "Mansur, S", photo: "" },
            { id: 3, title: "Wakil Direktur II", name: "Rieja Alfath Ramadhan", photo: "" },
            { id: 4, title: "Komanditer", name: "Maulana Fajri", photo: "" },
          ]);
        }
      } catch {
        setStrukturData([
          { id: 1, title: "Direktur", name: "Mustafa Hamid", photo: "" },
          { id: 2, title: "Wakil Direktur I", name: "Mansur, S", photo: "" },
          { id: 3, title: "Wakil Direktur II", name: "Rieja Alfath Ramadhan", photo: "" },
          { id: 4, title: "Komanditer", name: "Maulana Fajri", photo: "" },
        ]);
      }
    }
  }, []);

  // Listen for changes from admin panel (cross-tab sync)
  useEffect(() => {
    const loadStrukturData = () => {
      try {
        const saved = localStorage.getItem("hsk_struktur");
        if (saved) {
          setStrukturData(JSON.parse(saved));
        }
      } catch {}
    };

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "hsk_struktur") {
        try {
          const saved = e.newValue ? JSON.parse(e.newValue) : [];
          setStrukturData(saved);
        } catch {}
      }
    };

    const handleCustomUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<any[]>;
      if (customEvent.detail) {
        setStrukturData(customEvent.detail);
      } else {
        loadStrukturData();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadStrukturData();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("hsk_struktur_updated", handleCustomUpdate);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("hsk_struktur_updated", handleCustomUpdate);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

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
    const newReview = {
      id: Date.now().toString(),
      name: reviewForm.name,
      project: reviewForm.project,
      review: reviewForm.review,
      rating: reviewForm.rating,
      photos: photoPreviews
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewForm({ name: "", project: "", review: "", rating: 5 });
    setPhotos([]); setPhotoPreviews([]);
    showSuccess("Terima kasih! Ulasan Anda telah berhasil ditampilkan");
    setTimeout(() => {
      const el = document.getElementById("google-reviews");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <PageLayout>
      <section id="profil">
        <PageHeader
          title="Profil Perusahaan"
          subtitle="Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya."
          breadcrumb="PERUSAHAAN"
        />
      </section>

      {/* SEJARAH & PROFIL */}
      <section className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">SEJARAH KAMI</span>
                <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3 leading-snug">
                  Membangun Legacy Kualitas & Kepercayaan Sejak Awal Berdiri
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mt-4">
                  <strong>CV HANYA SATU KATA</strong> didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional. Bermula dari tim kecil yang berdedikasi tinggi di Banda Aceh, kini kami telah melayani berbagai proyek infrastruktur strategis di wilayah Indonesia.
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
                      <strong className="text-slate-800">CV Hanya Satu Kata</strong> — mengakar pada prinsip integritas <em>"satunya kata dengan perbuatan"</em> (konsistensi) serta komitmen mutlak (<em>single commitment</em>). Sekali janji kualitas dan batas waktu disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya tanpa kompromi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* VISI MISI */}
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

      {/* NILAI INTI */}
      <section id="nilai-inti" className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit">
                <Trophy className="w-3 h-3" /> NILAI INTI
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Fondasi Karakter & Komitmen Kami</h2>
              <p className="text-sm text-slate-600 mt-3">Lima prinsip utama yang menjadi landasan setiap keputusan dan tindakan CV Hanya Satu Kata.</p>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { icon: Award, title: "Integritas Mutlak", desc: "Satu kata dengan perbuatan. Komitmen yang diberikan langsung ditunaikan tanpa alasan dan tanpa kompromi.", color: "sky" },
                { icon: ShieldCheck, title: "Mutu Tanpa Tawar", desc: "Standar kualitas tertinggi di setiap proses — dari perencanaan hingga serah terima proyek.", color: "blue" },
                { icon: Target, title: "Tepat Waktu", desc: "Ketepatan waktu adalah kehormatan. Proyek selesai sesuai jadwal yang dijanjikan.", color: "sky" },
                { icon: Handshake, title: "Kepercayaan", desc: "Membangun hubungan jangka panjang berbasis kepercayaan, transparansi, dan saling menghargai.", color: "blue" },
                { icon: Lightbulb, title: "Inovasi Berkelanjutan", desc: "Terus belajar dan mengadopsi solusi terbaik untuk meningkatkan efisiensi dan hasil kerja.", color: "sky" },
                { icon: Users, title: "Tim yang Solid", desc: "Setiap anggota tim saling mendukung, berbagi pengetahuan, dan bekerja dengan sepenuh hati.", color: "blue" },
              ].map((nilai, i) => (
                <div key={i} className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${nilai.color === "sky" ? "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white" : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"} transition-all duration-300`}>
                    <nilai.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{nilai.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{nilai.desc}</p>
                </div>
              ))}
            </div>

            {/* GOOGLE REVIEWS - di dalam section Nilai Inti */}
            <div id="google-reviews" className="mt-20">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit">
                  <Star className="w-3 h-3 fill-sky-600" /> GOOGLE REVIEW
                </span>
                <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">Apa Kata Klien Kami?</h2>
                <p className="text-sm text-slate-600 mt-3">Bagikan pengalaman Anda bekerja sama dengan CV Hanya Satu Kata</p>
                <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
              </div>
            </div>
            <div className="max-w-2xl mx-auto space-y-6">
              {/* TAMPILKAN SEMUA REVIEW */}
              {reviews.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {reviews.map((r) => (
                    <div key={r.id} className="bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg">
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-200">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                            {r.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-slate-900">{r.name}</h3>
                            {r.project && (
                              <p className="text-xs text-sky-600 font-semibold">{r.project}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-4 h-4 ${s <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{r.review}</p>
                      {r.photos && r.photos.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-4">
                          {r.photos.map((photo, idx) => (
                            <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className="w-full aspect-square object-cover rounded-lg border border-slate-200" />
                          ))}
                        </div>
                      )}
                      <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <ThumbsUp className="w-3.5 h-3.5 text-sky-600" />
                          <span>Ulasan telah dipublikasikan</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* FORM TAMBAH REVIEW BARU */}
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
                    <span>Ulasan dan foto akan langsung dipublikasikan</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

      {/* STRUKTUR ORGANISASI - OUR TEAM */}
      <section id="struktur" className="bg-white">
          <div className="container mx-auto max-w-7xl px-4 py-12 sm:py-16">
            <div className="relative overflow-hidden rounded-2xl">
              <div className="relative w-full">
                {/* Background banner image simulating construction site */}
                <div className="relative h-64 sm:h-80 md:h-96 bg-gradient-to-r from-slate-200 via-sky-50 to-amber-50 overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                      <rect x="0" y="0" width="1200" height="400" fill="#e2e8f0" />
                      <line x1="100" y1="400" x2="100" y2="200" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="120" y1="400" x2="120" y2="180" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="140" y1="400" x2="140" y2="220" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="160" y1="400" x2="160" y2="190" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="180" y1="400" x2="180" y2="210" stroke="#94a3b8" strokeWidth="3" />
                      <path d="M 800 50 L 1100 250 L 1100 400 L 800 400 Z" fill="#cbd5e1" />
                      <path d="M 850 100 L 1080 280" stroke="#64748b" strokeWidth="2" />
                      <line x1="900" y1="50" x2="900" y2="400" stroke="#64748b" strokeWidth="4" />
                    </svg>
                  </div>
                  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-slate-900 tracking-wide">
                      SUSUNAN PENGURUS
                    </h2>
                    <div className="mt-4 flex items-center gap-2 text-slate-700">
                      <span>Home</span>
                      <span>›</span>
                      <span className="text-sky-600 font-medium">Susunan Pengurus</span>
                    </div>
                  </div>
                </div>

                {/* Management grid */}
                <div className="bg-white py-10 sm:py-14">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 px-4 sm:px-8">
                    {strukturData.length > 0 ? strukturData.map((item: any) => (
                      <div key={item.id} className="flex flex-col items-center text-center">
                        <div className="mb-4">
                          {item.photo ? (
                            <img src={item.photo} alt={item.title} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-sky-200 mx-auto" />
                          ) : (
                            defaultIcons[item.title] || (
                              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-sky-100 flex items-center justify-center mx-auto">
                                <span className="text-sky-600 font-bold text-xs">No Image</span>
                              </div>
                            )
                          )}
                        </div>
                        <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base uppercase tracking-wide">
                          {item.title}
                        </h3>
                        <p className="text-slate-700 text-sm sm:text-base font-medium mt-1">
                          {item.name}
                        </p>
                        <div className="w-16 h-0.5 bg-sky-500 mt-4"></div>
                      </div>
                    )) : (
                      // Fallback default positions if no data
                      <>
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-4">{defaultIcons["Direktur"]}</div>
                          <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base uppercase tracking-wide">DIREKTUR</h3>
                          <p className="text-slate-700 text-sm sm:text-base font-medium mt-1">(Mustafa Hamid)</p>
                          <div className="w-16 h-0.5 bg-sky-500 mt-4"></div>
                        </div>
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-4">{defaultIcons["Wakil Direktur I"]}</div>
                          <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base uppercase tracking-wide">WAKIL DIREKTUR I</h3>
                          <p className="text-slate-700 text-sm sm:text-base font-medium mt-1">(Mansur, S)</p>
                          <div className="w-16 h-0.5 bg-sky-500 mt-4"></div>
                        </div>
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-4">{defaultIcons["Wakil Direktur II"]}</div>
                          <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base uppercase tracking-wide">WAKIL DIREKTUR II</h3>
                          <p className="text-slate-700 text-sm sm:text-base font-medium mt-1">(Rieja Alfath Ramadhan)</p>
                          <div className="w-16 h-0.5 bg-sky-500 mt-4"></div>
                        </div>
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-4">{defaultIcons["Komanditer"]}</div>
                          <h3 className="font-sans font-bold text-slate-900 text-sm sm:text-base uppercase tracking-wide">KOMANDITER</h3>
                          <p className="text-slate-700 text-sm sm:text-base font-medium mt-1">(Maulana Fajri)</p>
                          <div className="w-16 h-0.5 bg-sky-500 mt-4"></div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* STRATEGI BISNIS */}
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
        
              {/* PENGHARGAAN */}
      {/* PENGHARGAAN removed */}
    </PageLayout>
  );
};

export default Perusahaan;
