"use client";

import React, { useEffect, useRef, useState } from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { GoogleReviews } from "@/components/landing/GoogleReviews";
import { Eye, ShieldCheck, Lightbulb, ScrollText, Users, Star, MessageSquare, ThumbsUp, Send, Camera, X, Trophy, Target, Handshake, Award, ExternalLink } from "lucide-react";
import { showSuccess } from "@/utils/toast";
import { useProfilContent, useVisiMisiContent, useNilaiIntiContent, useStrategiContent } from "@/hooks/usePerusahaanContent";
import { supabase } from "@/integrations/supabase/client";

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

const DEFAULT_STRUKTUR_IMAGE = "https://images.unsplash.com/photo-1552664730-d307ca824d35?w=1200&h=800&fit=crop";

const Perusahaan: React.FC = () => {
  const [strukturData, setStrukturData] = useState<{
    image: string;
    title: string;
    subtitle: string;
  } | null>(null);
  const [reviews, setReviews] = useState<Array<{
    id: string;
    name: string;
    project: string;
    review: string;
    rating: number;
    photos: string[];
  }>>([]);
  const [loading, setLoading] = useState(true);

  // Real-time synced content from admin panel
  const profil = useProfilContent();
  const visiMisi = useVisiMisiContent();
  const nilaiInti = useNilaiIntiContent();
  const strategi = useStrategiContent();

  // Load initial data from Supabase
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Fetch struktur data
        const { data: strukturData, error: strukturError } = await supabase
          .from('perusahaan')
          .select('struktur_image, struktur_title, struktur_subtitle')
          .single();
        
        if (strukturError && strukturError.code !== 'PGRST116') {
          console.error("Error fetching struktur data:", strukturError);
        }
        
        // Fetch reviews
        const { data: reviewsData, error: reviewsError } = await supabase
          .from('perusahaan')
          .select('google_reviews')
          .single();
        
        if (reviewsError && reviewsError.code !== 'PGRST116') {
          console.error("Error fetching reviews data:", reviewsError);
        }
        
        // Set struktur data
        if (strukturData) {
          setStrukturData({
            image: strukturData.struktur_image || DEFAULT_STRUKTUR_IMAGE,
            title: strukturData.struktur_title || "SUSUNAN PENGURUS",
            subtitle: strukturData.struktur_subtitle || "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
          });
        } else {
          setStrukturData({
            image: DEFAULT_STRUKTUR_IMAGE,
            title: "SUSUNAN PENGURUS",
            subtitle: "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
          });
        }
        
        // Set reviews
        if (reviewsData && Array.isArray(reviewsData.google_reviews)) {
          setReviews(reviewsData.google_reviews);
        } else {
          setReviews([]);
        }
      } catch (error) {
        console.error("Error loading initial data:", error);
        // Set defaults
        setStrukturData({
          image: DEFAULT_STRUKTUR_IMAGE,
          title: "SUSUNAN PENGURUS",
          subtitle: "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
        });
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Listen for real-time updates from Supabase
  useEffect(() => {
    const channel = supabase
      .channel('perusahaan_public_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'perusahaan' },
        async () => {
          try {
            // Fetch updated struktur data
            const { data: strukturData, error: strukturError } = await supabase
              .from('perusahaan')
              .select('struktur_image, struktur_title, struktur_subtitle')
              .single();
            
            if (!strukturError && strukturData) {
              setStrukturData({
                image: strukturData.struktur_image || DEFAULT_STRUKTUR_IMAGE,
                title: strukturData.struktur_title || "SUSUNAN PENGURUS",
                subtitle: strukturData.struktur_subtitle || "Struktur Kepengurusan & Organisasi CV Hanya Satu Kata",
              });
            }
            
            // Fetch updated reviews
            const { data: reviewsData, error: reviewsError } = await supabase
              .from('perusahaan')
              .select('google_reviews')
              .single();
            
            if (!reviewsError && reviewsData && Array.isArray(reviewsData.google_reviews)) {
              setReviews(reviewsData.google_reviews);
            }
          } catch (error) {
            console.error("Error in realtime update:", error);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <PageLayout>
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-sky-600 text-white flex items-center justify-center">
              <Star className="w-6 h-6" />
            </div>
            <p className="mt-4 text-slate-600">Memuat data perusahaan...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section id="profil">
        <PageHeader
          title={profil.judul || "Profil Perusahaan"}
          subtitle={profil.subtitle || "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya."}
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
                  {profil.konten || "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional. Bermula dari tim kecil yang berdedikasi tinggi di Banda Aceh, kini kami telah melayani berbagai proyek infrastruktur strategis di wilayah Indonesia."}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mt-3">
                  Setiap proyek bukan sekadar struktur fisik, melainkan juga tentang dampak sosial dan ekonomi bagi masyarakat sekitar. Karena itu, kami menerapkan standar mutu K3 tertinggi, menggunakan material bersertifikat SNI, dan memberdayakan sumber daya manusia lokal di setiap pekerjaan.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {[\"Berpengalaman\", \"Terpercaya\", \"Bersertifikat\"].map((tag, i) => (
                    <span key={i} className=\"px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold rounded-full\">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className=\"bg-gradient-to-br from-sky-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg\">\n                  <div className=\"flex items-center gap-2 mb-4\">\n                    <ScrollText className=\"w-5 h-5 text-sky-200\" />\n                    <h3 className=\"font-bold text-sm uppercase tracking-wider text-sky-200\">Legalitas Perusahaan</h3>\n                  </div>\n                  <div className=\"space-y-3\">\n                    <div className=\"flex items-start gap-3\">\n                      <div className=\"w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0\" />\n                      <p className=\"text-xs text-sky-100 leading-relaxed\">\n                        <strong className=\"text-white\">Akta Pendirian:</strong> No. 05 pada <strong className=\"text-white\">07 Januari 2019</strong> — tekad bulat di awal tahun untuk memulai langkah usaha yang terarah.\n                      </p>\n                    </div>\n                    <div className=\"flex items-start gap-3\">\n                      <div className=\"w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0\" />\n                      <p className=\"text-xs text-sky-100 leading-relaxed\">\n                        <strong className=\"text-white\">Perubahan Terbaru:</strong> No. 08 pada <strong className=\"text-white\">08 Juli 2026</strong> — kematangan operasional dan regenerasi kepemimpinan.\n                      </p>\n                    </div>\n                    <div className=\"flex items-start gap-3\">\n                      <div className=\"w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 flex-shrink-0\" />\n                      <p className=\"text-xs text-sky-100 leading-relaxed\">\n                        <strong className=\"text-white\">Fokus Layanan:</strong> Pelaksanaan konstruksi, pengadaan barang/jasa, dan kemitraan teknis dengan menjunjung tinggi ketepatan komitmen dan konsistensi operasional.\n                      </p>\n                    </div>\n                  </div>\n                </div>\n                <div className=\"bg-slate-50 border border-slate-200 rounded-2xl p-6\">\n                  <div className=\"flex items-center gap-2 mb-3\">\n                    <Lightbulb className=\"w-5 h-5 text-sky-600\" />\n                    <h3 className=\"font-bold text-sm text-slate-900 uppercase tracking-wider\">Filosofi Nama</h3>\n                  </div>\n                  <div className=\"flex items-start gap-3\">\n                    <div className=\"w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0\" />\n                    <p className=\"text-xs text-slate-600 leading-relaxed\">\n                      <strong className=\"text-slate-800\">CV Hanya Satu Kata</strong> — mengakar pada prinsip integritas <em>\"satunya kata dengan perbuatan\"</em> (konsistensi) serta komitmen mutlak (<em>single commitment</em>). Sekali janji kualitas dan batas waktu disepakati, seluruh sumber daya dikerahkan untuk mewujudkannya tanpa kompromi.\n                    </p>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n\n\n      {/* VISI MISI - DINAMIS DARI ADMIN */}\n            <section id=\"visi-misi\" className=\"py-16 sm:py-20 bg-slate-50 border-y border-slate-200\">\n                <div className=\"container mx-auto max-w-7xl px-4\">\n                  <div className=\"text-center max-w-3xl mx-auto mb-12\">\n                    <span className=\"text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full\">\n                      VISI & MISI\n                    </span>\n                    <h2 className=\"text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3\">\n                      {visiMisi.heading}\n                    </h2>\n                    <div className=\"w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full\" />\n                  </div>\n      \n                  <div className=\"max-w-4xl mx-auto\">\n                    <div className=\"bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden\">\n                      <div className=\"bg-sky-50 px-8 py-5 border-b border-sky-100 flex items-center gap-3\">\n                        <div className=\"w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center\">\n                          <Eye className=\"w-5 h-5\" />\n                        </div>\n                        <h3 className=\"font-sans font-bold text-lg text-slate-900\">Visi</h3>\n                      </div>\n                      <div className=\"p-8\">\n                        <p className=\"text-slate-700 leading-relaxed text-base italic\">\n                          \"{visiMisi.visi}\"\n                        </p>\n                      </div>\n                    </div>\n                  </div>\n      \n                  <div className=\"max-w-4xl mx-auto mt-8\">\n                    <div className=\"bg-sky-50 px-8 py-5 border-b border-sky-100 flex items-center gap-3 rounded-t-2xl\">\n                      <div className=\"w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center\">\n                        <Trophy className=\"w-5 h-5\" />\n                      </div>\n                      <h3 className=\"font-sans font-bold text-lg text-slate-900\">Misi</h3>\n                    </div>\n                    <div className=\"bg-white rounded-b-2xl border-x border-slate-200 p-8\">\n                      <ul className=\"space-y-4\">\n                        {visiMisi.misi.split('\\n').filter(line => line.trim()).map((line, i) => (\n                          <li key={i} className=\"flex items-start gap-3 text-slate-700\">\n                            <span className=\"flex-shrink-0 w-6 h-6 rounded-full bg-sky-100 text-sky-600 text-xs font-bold flex items-center justify-center mt-0.5\">\n                              {i + 1}\n                            </span>\n                            <span className=\"text-base leading-relaxed pt-0.5\">{line.trim()}</span>\n                          </li>\n                        ))}\n                      </ul>\n                    </div>\n                  </div>\n                </div>\n              </section>\n\n      {/* NILAI INTI - DINAMIS DARI ADMIN */}\n      <section id=\"nilai-inti\" className=\"py-16 sm:py-20 bg-white\">\n          <div className=\"container mx-auto max-w-7xl px-4\">\n            <div className=\"text-center max-w-3xl mx-auto mb-12\">\n              <span className=\"text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit\">\n                <Trophy className=\"w-3 h-3\" /> NILAI INTI\n              </span>\n              <h2 className=\"text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3\">Fondasi Karakter & Komitmen Kami</h2>\n              <p className=\"text-sm text-slate-600 mt-3\">Lima prinsip utama yang menjadi landasan setiap keputusan dan tindakan CV Hanya Satu Kata.</p>\n              <div className=\"w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full\" />\n            </div>\n            <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto\">\n              {nilaiInti.map((nilai, i) => (\n                <div key={i} className=\"group p-6 rounded-2xl bg-white border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all duration-300\">\n                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${i % 2 === 0 ? \"bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white\" : \"bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white\"} transition-all duration-300`}>\n                    {i === 0 && <Award className=\"w-6 h-6\" />}\n                    {i === 1 && <ShieldCheck className=\"w-6 h-6\" />}\n                    {i === 2 && <Target className=\"w-6 h-6\" />}\n                    {i === 3 && <Handshake className=\"w-6 h-6\" />}\n                    {i === 4 && <Lightbulb className=\"w-6 h-6\" />}\n                    {i === 5 && <Users className=\"w-6 h-6\" />}\n                  </div>\n                  <h3 className=\"font-bold text-slate-900 mb-2\">{nilai.title}</h3>\n                  <p className=\"text-xs text-slate-600 leading-relaxed\">{nilai.desc}</p>\n                </div>\n              ))}\n            </div>\n\n            {/* GOOGLE REVIEWS - di dalam section Nilai Inti */}\n            <div id=\"google-reviews\" className=\"mt-20\">\n              <div className=\"text-center max-w-3xl mx-auto mb-12\">\n                <span className=\"text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full flex items-center gap-2 mx-auto w-fit\">\n                  <Star className=\"w-3 h-3 fill-sky-600\" /> GOOGLE REVIEW\n                </span>\n                <h2 className=\"text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3\">Apa Kata Klien Kami?</h2>\n                <p className=\"text-sm text-slate-600 mt-3\">Bagikan pengalaman Anda bekerja sama dengan CV Hanya Satu Kata</p>\n                <div className=\"w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full\" />\n              </div>\n            </div>\n            <div className=\"max-w-2xl mx-auto space-y-6\">\n              {/* TAMPILKAN SEMUA REVIEW */}\n              {reviews.length > 0 ? (\n                <div className=\"space-y-4 mb-8\">\n                  {reviews.map((r) => (\n                    <div key={r.id} className=\"bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg\">\n                      <div className=\"flex items-center justify-between mb-4 pb-4 border-b border-slate-200\">\n                        <div className=\"flex items-center gap-3\">\n                          <div className=\"w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0\">\n                            {r.name.charAt(0).toUpperCase()}\n                          </div>\n                          <div>\n                            <h3 className=\"font-bold text-base text-slate-900\">{r.name}</h3>\n                            {r.project && (\n                              <p className=\"text-xs text-sky-600 font-semibold\">{r.project}</p>\n                            )}\n                          </div>\n                        </div>\n                        <div className=\"flex gap-0.5\">\n                          {[1, 2, 3, 4, 5].map((s) => (\n                            <Star key={s} className={`w-4 h-4 ${s <= r.rating ? \"fill-yellow-400 text-yellow-400\" : \"text-slate-300\"}`} />\n                          ))}\n                        </div>\n                      </div>\n                      <p className=\"text-sm text-slate-700 leading-relaxed\">{r.review}</p>\n                      {r.photos && r.photos.length > 0 && (\n                        <div className=\"grid grid-cols-3 sm:grid-cols-5 gap-2 mt-4\">\n                          {r.photos.map((photo, idx) => (\n                            <img key={idx} src={photo} alt={`Foto ${idx + 1}`} className=\"w-full aspect-square object-cover rounded-lg border border-slate-200\" />\n                          ))}\n                        </div>\n                      )}\n                      <div className=\"mt-6 pt-4 border-t border-slate-200 flex items-center justify-between\">\n                        <div className=\"flex items-center gap-2 text-xs text-slate-500\">\n                          <ThumbsUp className=\"w-3.5 h-3.5 text-sky-600\" />\n                          <span>Ulasan telah dipublikasikan</span>\n                        </div>\n                      </div>\n                    </div>\n                  ))}\n                </div>\n              ) : null}\n\n              {/* LINK KE GOOGLE MAPS - GANTI FORM ULASAN LOKAL */}\n                            <a\n                              href=\"https://maps.app.goo.gl/KrjugLTQ99t8xb6e7\"\n                              target=\"_blank\"\n                              rel=\"noopener noreferrer\"\n                              className=\"block bg-gradient-to-br from-slate-50 to-white border-2 border-sky-200 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl hover:border-sky-500 transition-all group\"\n                            >\n                              <div className=\"flex items-center gap-2 mb-2\">\n                                <div className=\"w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center group-hover:bg-sky-700 transition-colors\">\n                                  <MessageSquare className=\"w-5 h-5\" />\n                                </div>\n                                <h3 className=\"font-bold text-lg text-slate-900 group-hover:text-sky-700 transition-colors\">Berikan Nilai di Google Maps</h3>\n                              </div>\n                              <p className=\"text-xs text-slate-500 mb-6\">Pendapat Anda sangat berarti untuk peningkatan layanan kami</p>\n                              <div className=\"flex items-center justify-between\">\n                                <div className=\"flex items-center gap-1\">\n                                  {[1, 2, 3, 4, 5].map((star) => (\n                                    <Star key={star} className=\"w-5 h-5 fill-yellow-400 text-yellow-400\" />\n                                  ))}\n                                  <span className=\"ml-2 text-xs font-bold text-sky-600\">5.0 / 5.0</span>\n                                </div>\n                                <span className=\"inline-flex items-center gap-2 bg-sky-600 group-hover:bg-sky-700 text-white font-bold px-6 py-3 rounded-lg transition-colors shadow-md group-hover:shadow-lg\">\n                                  Buka Google Maps\n                                  <ExternalLink className=\"w-4 h-4\" />\n                                </span>\n                              </div>\n                            </a>\n            </div>\n          </div>\n        </section>\n\n      {/* STRUKTUR ORGANISASI - OUR TEAM */}\n      <section id=\"struktur\" className=\"bg-white\">\n          <div className=\"container mx-auto max-w-7xl px-4 py-12 sm:py-16\">\n            <div className=\"relative overflow-hidden rounded-2xl\">\n              <div className=\"relative w-full\">\n                {/* Background banner image simulating construction site */}\n                <div className=\"relative h-64 sm:h-80 md:h-96 bg-gradient-to-r from-slate-200 via-sky-50 to-amber-50 overflow-hidden\">\n                  <div className=\"absolute inset-0 opacity-30\">\n                    <svg viewBox=\"0 0 1200 400\" className=\"w-full h-full\" preserveAspectRatio=\"xMidYMid slice\">\n                      <rect x=\"0\" y=\"0\" width=\"1200\" height=\"400\" fill=\"#e2e8f0\" />\n                      <line x1=\"100\" y1=\"400\" x2=\"100\" y2=\"200\" stroke=\"#94a3b8\" strokeWidth=\"3\" />\n                      <line x1=\"120\" y1=\"400\" x2=\"120\" y2=\"180\" stroke=\"#94a3b8\" strokeWidth=\"3\" />\n                      <line x1=\"140\" y1=\"400\" x2=\"140\" y2=\"220\" stroke=\"#94a3b8\" strokeWidth=\"3\" />\n                      <line x1=\"160\" y1=\"400\" x2=\"160\" y2=\"190\" stroke=\"#94a3b8\" strokeWidth=\"3\" />\n                      <line x1=\"180\" y1=\"400\" x2=\"180\" y2=\"210\" stroke=\"#94a3b8\" strokeWidth=\"3\" />\n                      <path d=\"M 800 50 L 1100 250 L 1100 400 L 800 400 Z\" fill=\"#cbd5e1\" />\n                      <path d=\"M 850 100 L 1080 280\" stroke=\"#64748b\" strokeWidth=\"2\" />\n                      <line x1=\"900\" y1=\"50\" x2=\"900\" y2=\"400\" stroke=\"#64748b\" strokeWidth=\"4\" />\n                    </svg>\n                  </div>\n                  <div className=\"relative z-10 flex flex-col items-center justify-center h-full text-center px-4\">\n                    <h2 className=\"text-3xl sm:text-4xl md:text-5xl font-serif font-black text-slate-900 tracking-wide\">\n                      {strukturData?.title || \"SUSUNAN PENGURUS\"}\n                    </h2>\n                    <div className=\"mt-4 flex items-center gap-2 text-slate-700\">\n                      <span>Home</span>\n                      <span>›</span>\n                      <span className=\"text-sky-600 font-medium\">Susunan Pengurus</span>\n                    </div>\n                  </div>\n                </div>\n\n                {/* Management image */}\n                <div className=\"bg-white py-10 sm:py-14\">\n                  <div className=\"px-4 sm:px-8\">\n                    {strukturData?.image ? (\n                      <div className=\"bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col items-center\">\n                        <img\n                          src={strukturData.image}\n                          alt={strukturData?.title || \"Struktur Organisasi\"}\n                          className=\"w-full max-w-5xl mx-auto max-h-[900px] object-contain\"\n                        />\n                      </div>\n                    ) : (\n                      <div className=\"bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-12 text-center\">\n                        <div className=\"w-16 h-16 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4\">\n                          <Camera className=\"w-8 h-8\" />\n                        </div>\n                        <h3 className=\"font-bold text-slate-900 text-lg\">Gambar Struktur Organisasi</h3>\n                        <p className=\"text-slate-600 text-sm mt-2\">Gambar bagan struktur organisasi belum tersedia.</p>\n                      </div>\n                    )}\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n\n      {/* STRATEGI BISNIS - DINAMIS DARI ADMIN */}\n      <section id=\"strategi\" className=\"py-16 sm:py-20 bg-white\">\n          <div className=\"container mx-auto max-w-7xl px-4\">\n            <div className=\"text-center max-w-3xl mx-auto mb-12\">\n              <span className=\"text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full\">STRATEGY</span>\n              <h2 className=\"text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3\">Strategi Bisnis Kami</h2>\n              <div className=\"w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full\" />\n            </div>\n            <div className=\"grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto\">\n              {strategi.map((s, i) => (\n                <div key={i} className=\"p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-500 transition-all\">\n                  <div className=\"text-4xl font-black text-sky-600/20 mb-3\">{i + 1}</div>\n                  <h3 className=\"font-bold text-slate-900 mb-2\">{s.title}</h3>\n                  <p className=\"text-xs text-slate-600 leading-relaxed\">{s.desc}</p>\n                </div>\n              ))}\n            </div>\n          </div>\n        </section>\n        \n              </PageLayout>\n  );\n}\n\nexport default Perusahaan;