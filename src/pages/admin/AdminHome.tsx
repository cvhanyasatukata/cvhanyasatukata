import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "./AdminLayout";

const STORAGE_KEYS = {
  hero: "hsk_home_hero",
  about: "hsk_home_about",
  maps: "hsk_home_maps",
  footer: "hsk_home_footer",
  header: "hsk_home_header",
};

const defaultHero = {
  badge: "MEMBANGUN DENGAN KOMITMEN",
  title1: "KUALITAS.",
  title2: "INTEGRITAS.",
  title3: "CV HANYA SATU KATA.",
  desc: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
  bgImage: "/images/hero-background.png",
};

const defaultAbout = {
  badge: "PROFIL PERUSAHAAN",
  heading: "CV HANYA SATU KATA: Solusi Terintegrasi Contractor & Leveransier",
  paragraph: "CV HANYA SATU KATA beroperasi sebagai kontraktor umum (general contractor) dan leveransier terkemuka yang menyediakan jasa konstruksi terpadu dan penyediaan pasokan material proyek secara tepat waktu.",
  imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
  badgeText: "Terpercaya",
  badgeSub: "Komitmen Kualitas Konstruksi & Pasokan Leveransier",
  features: [
    "Penyedia Jasa Konstruksi & Leveransier",
    "Suplai Material & Alat Berat Terlengkap",
    "Standar Mutu & Keselamatan K3 Ketat",
    "Tim Ahli & Tenaga Kerja Terlatih",
    "Jaminan Ketepatan Waktu & Anggaran",
  ],
};

const defaultMaps = {
  embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890",
  mapsLink: "https://maps.app.goo.gl/KrjugLTQ99t8xb6e7",
  locationName: "CV HANYA SATU KATA",
  locationCity: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
};

const defaultHeader = {
  email: "hanyasatukata@gmail.com",
  postalCode: "23320",
  workingHours: "Senin - Sabtu: 08.00 - 17.30",
};

const defaultFooter = {
  brandDesc: "Perusahaan General Contractor & Leveransier Suplai Material dan Alat Berat terpercaya di Indonesia.",
  LayananUtama: [
    "Kontraktor Gedung",
    "Pekerjaan Sipil",
    "Rancang dan Bangun",
    "Program Magang",
  ],
  address: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
  socialIg: "https://instagram.com/cvhanyasatukata",
  socialTiktok: "https://tiktok.com/@cv.hanyasatukata",
};

const AdminHome: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const sectionFromUrl = searchParams.get("section");
    if (sectionFromUrl) {
      setActiveSection(sectionFromUrl);
    }
  }, [searchParams]);

  const sections = [
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "maps", label: "Maps" },
    { id: "header", label: "Header" },
    { id: "footer", label: "Footer" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Halaman Home</h1>
          <p className="text-sm text-slate-500 mt-1">Edit konten halaman utama website</p>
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
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeSection === "hero" && <HeroSection />}
            {activeSection === "about" && <AboutSection />}
            {activeSection === "maps" && <MapsSection />}
            {activeSection === "header" && <HeaderSection />}
            {activeSection === "footer" && <FooterSection />}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

// ============ HERO SECTION ============
const HeroSection: React.FC = () => {
  const [form, setForm] = useState(defaultHero);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setForm(defaultHero);
          return;
        }

        setForm({
          badge: data.hero_badge || defaultHero.badge,
          title1: data.hero_title1 || defaultHero.title1,
          title2: data.hero_title2 || defaultHero.title2,
          title3: data.hero_title3 || defaultHero.title3,
          desc: data.hero_desc || defaultHero.desc,
          bgImage: data.hero_bg_image || defaultHero.bgImage,
        });
      } catch (error) {
        console.error("Error fetching hero content:", error);
        setForm(defaultHero);
      }
    };

    fetchHero();
    setIsEditing(false);
  }, []);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('home_content')
        .upsert({
          hero_badge: form.badge,
          hero_title1: form.title1,
          hero_title2: form.title2,
          hero_title3: form.title3,
          hero_desc: form.desc,
          hero_bg_image: form.bgImage,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (error) {
        console.error("Error saving hero content:", error);
        alert("Gagal menyimpan perubahan!");
        return;
      }

      alert("Perubahan Hero disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving hero content:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Hero Section</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Konten
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-slate-900 rounded-xl overflow-hidden">
        <div className="relative min-h-[200px] flex items-center">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" style={{ backgroundImage: `url('${form.bgImage}')` }} />
          <div className="relative z-10 p-6 max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-0.5 bg-sky-400" />
              <span className="text-sky-400 font-bold text-[10px] uppercase tracking-widest">{form.badge}</span>
            </div>
            <h1 className="font-black text-white leading-[0.95]">
              <span className="block text-2xl">{form.title1}</span>
              <span className="block text-2xl text-sky-400">{form.title2}</span>
              <span className="block text-2xl">{form.title3}</span>
            </h1>
            <div className="w-8 h-0.5 bg-white mt-3" />
            <p className="text-slate-300 text-xs mt-3 leading-relaxed">{form.desc}</p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge Text</label>
              <input type="text" value={form.badge} onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul Baris 1</label>
              <input type="text" value={form.title1} onChange={(e) => setForm((p) => ({ ...p, title1: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul Baris 2 (Warna Sky)</label>
              <input type="text" value={form.title2} onChange={(e) => setForm((p) => ({ ...p, title2: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul Baris 3</label>
              <input type="text" value={form.title3} onChange={(e) => setForm((p) => ({ ...p, title3: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">URL Background Image</label>
              <input type="text" value={form.bgImage} onChange={(e) => setForm((p) => ({ ...p, bgImage: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi</label>
            <textarea value={form.desc} onChange={(e) => setForm((p) => ({ ...p, desc: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 resize-none" />
          </div>
        </div>
      )}
    </div>
  );
};

// ============ ABOUT SECTION ============
const AboutSection: React.FC = () => {
  const [form, setForm] = useState(defaultAbout);
  const [isEditing, setIsEditing] = useState(false);
  const [newFeature, setNewFeature] = useState("");

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setForm(defaultAbout);
          return;
        }

        setForm({
          badge: data.about_badge || defaultAbout.badge,
          heading: data.about_heading || defaultAbout.heading,
          paragraph: data.about_paragraph || defaultAbout.paragraph,
          imageUrl: data.about_image_url || defaultAbout.imageUrl,
          badgeText: data.about_badge_text || defaultAbout.badgeText,
          badgeSub: data.about_badge_sub || defaultAbout.badgeSub,
          features: data.about_features || defaultAbout.features,
        });
      } catch (error) {
        console.error("Error fetching about content:", error);
        setForm(defaultAbout);
      }
    };

    fetchAbout();
    setIsEditing(false);
  }, []);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('home_content')
        .upsert({
          about_badge: form.badge,
          about_heading: form.heading,
          about_paragraph: form.paragraph,
          about_image_url: form.imageUrl,
          about_badge_text: form.badgeText,
          about_badge_sub: form.badgeSub,
          about_features: form.features,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (error) {
        console.error("Error saving about content:", error);
        alert("Gagal menyimpan perubahan!");
        return;
      }

      alert("Perubahan About disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving about content:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    setForm((p) => ({ ...p, features: [...p.features, newFeature.trim()] }));
    setNewFeature("");
  };

  const handleRemoveFeature = (idx: number) => {
    setForm((p) => ({ ...p, features: p.features.filter((_, i) => i !== idx) }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">About Section</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Konten
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            {form.imageUrl && (
              <div className="rounded-xl overflow-hidden shadow-lg border-4 border-white">
                <img src={form.imageUrl} alt="About" className="w-full h-48 object-cover" />
              </div>
            )}
            {form.badgeText && (
              <div className="mt-3 bg-slate-900 text-white p-4 rounded-xl max-w-[200px] border-2 border-sky-400">
                <p className="text-2xl font-black text-sky-400">{form.badgeText}</p>
                <p className="text-xs text-slate-300 mt-1">{form.badgeSub}</p>
              </div>
            )}
          </div>
          <div className="space-y-3">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">{form.badge}</span>
            <h3 className="text-lg font-black text-slate-900">{form.heading}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{form.paragraph}</p>
            <div className="space-y-1.5">
              {form.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge Text</label>
              <input type="text" value={form.badge} onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Heading</label>
              <input type="text" value={form.heading} onChange={(e) => setForm((p) => ({ ...p, heading: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Paragraf</label>
            <textarea value={form.paragraph} onChange={(e) => setForm((p) => ({ ...p, paragraph: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 resize-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Image URL</label>
              <input type="text" value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge Terpercaya</label>
              <input type="text" value={form.badgeText} onChange={(e) => setForm((p) => ({ ...p, badgeText: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge Sub</label>
              <input type="text" value={form.badgeSub} onChange={(e) => setForm((p) => ({ ...p, badgeSub: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Fitur / Keunggulan ({form.features.length} item)</label>
            <div className="space-y-2">
              {form.features.map((f, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={f} onChange={(e) => { const updated = [...form.features]; updated[i] = e.target.value; setForm((p) => ({ ...p, features: updated })); }} className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
                  <button onClick={() => handleRemoveFeature(i)} className="text-red-500 hover:text-red-700 font-bold px-2">✕</button>
                </div>
              ))}
              <div className="flex gap-2">
                <input type="text" value={newFeature} onChange={(e) => setNewFeature(e.target.value)} placeholder="Tambah fitur baru..." className="flex-1 px-3 py-1.5 border border-dashed border-sky-400 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" onKeyDown={(e) => e.key === "Enter" && handleAddFeature()} />
                <button onClick={handleAddFeature} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium">+</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============ MAPS SECTION ============
const MapsSection: React.FC = () => {
  const [form, setForm] = useState(defaultMaps);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchMaps = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setForm(defaultMaps);
          return;
        }

        setForm({
          embedUrl: data.maps_embed_url || defaultMaps.embedUrl,
          mapsLink: data.maps_link || defaultMaps.mapsLink,
          locationName: data.location_name || defaultMaps.locationName,
          locationCity: data.location_city || defaultMaps.locationCity,
        });
      } catch (error) {
        console.error("Error fetching maps content:", error);
        setForm(defaultMaps);
      }
    };

    fetchMaps();
    setIsEditing(false);
  }, []);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('home_content')
        .upsert({
          maps_embed_url: form.embedUrl,
          maps_link: form.mapsLink,
          location_name: form.locationName,
          location_city: form.locationCity,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (error) {
        console.error("Error saving maps content:", error);
        alert("Gagal menyimpan perubahan!");
        return;
      }

      alert("Perubahan Maps disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving maps content:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Maps Section</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Konten
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-slate-900 rounded-xl overflow-hidden">
        <div className="p-4">
          <iframe
            src={form.embedUrl}
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="w-full rounded-lg"
            title="Lokasi"
          />
        </div>
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">
            <span className="text-sm">📍</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm">{form.locationName}</p>
            <p className="text-slate-400 text-xs">{form.locationCity}</p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Google Maps Embed URL</label>
            <input type="text" value={form.embedUrl} onChange={(e) => setForm((p) => ({ ...p, embedUrl: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            <p className="text-[10px] text-slate-500 mt-1">Ambil dari Google Maps → Share → Embed a map → salin src URL</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Google Maps Link</label>
              <input type="text" value={form.mapsLink} onChange={(e) => setForm((p) => ({ ...p, mapsLink: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lokasi</label>
              <input type="text" value={form.locationName} onChange={(e) => setForm((p) => ({ ...p, locationName: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kota / Alamat</label>
              <input type="text" value={form.locationCity} onChange={(e) => setForm((p) => ({ ...p, locationCity: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============ HEADER SECTION ============
const HeaderSection: React.FC = () => {
  const [form, setForm] = useState(defaultHeader);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchHeader = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setForm(defaultHeader);
          return;
        }

        setForm({
          email: data.header_email || defaultHeader.email,
          postalCode: data.header_postal_code || defaultHeader.postalCode,
          workingHours: data.header_working_hours || defaultHeader.workingHours,
        });
      } catch (error) {
        console.error("Error fetching header content:", error);
        setForm(defaultHeader);
      }
    };

    fetchHeader();
    setIsEditing(false);
  }, []);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('home_content')
        .upsert({
          header_email: form.email,
          header_postal_code: form.postalCode,
          header_working_hours: form.workingHours,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (error) {
        console.error("Error saving header content:", error);
        alert("Gagal menyimpan perubahan!");
        return;
      }

      alert("Perubahan Header disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving header content:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Header (Kontak)</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Konten
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-wrap gap-6 items-center">
        <div className="flex items-center gap-2">
          <span className="bg-sky-100 border border-sky-200 text-sky-600 w-8 h-8 rounded-lg flex items-center justify-center text-xs">✉</span>
          <div className="text-xs">
            <p className="text-[10px] font-bold uppercase text-slate-500">Email</p>
            <p className="text-slate-800 font-medium">{form.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-sky-100 border border-sky-200 text-sky-600 w-8 h-8 rounded-lg flex items-center justify-center text-xs">📮</span>
          <div className="text-xs">
            <p className="text-[10px] font-bold uppercase text-slate-500">Kode Pos</p>
            <p className="text-slate-800 font-medium">{form.postalCode}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-slate-100 border border-slate-200 text-slate-600 w-8 h-8 rounded-lg flex items-center justify-center text-xs">🕐</span>
          <div className="text-xs">
            <p className="text-[10px] font-bold uppercase text-slate-500">Jam Kerja</p>
            <p className="text-slate-800 font-medium">{form.workingHours}</p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input type="text" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kode Pos</label>
              <input type="text" value={form.postalCode} onChange={(e) => setForm((p) => ({ ...p, postalCode: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Jam Kerja</label>
              <input type="text" value={form.workingHours} onChange={(e) => setForm((p) => ({ ...p, workingHours: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============ FOOTER SECTION ============
const FooterSection: React.FC = () => {
  const [form, setForm] = useState(defaultFooter);
  const [isEditing, setIsEditing] = useState(false);
  const [newLayanan, setNewLayanan] = useState("");

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setForm(defaultFooter);
          return;
        }

        setForm({
          brandDesc: data.footer_brand_desc || defaultFooter.brandDesc,
          LayananUtama: data.footer_layanan_utama || defaultFooter.LayananUtama,
          address: data.footer_address || defaultFooter.address,
          socialIg: data.footer_social_ig || defaultFooter.socialIg,
          socialTiktok: data.footer_social_tiktok || defaultFooter.socialTiktok,
        });
      } catch (error) {
        console.error("Error fetching footer content:", error);
        setForm(defaultFooter);
      }
    };

    fetchFooter();
    setIsEditing(false);
  }, []);

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from('home_content')
        .upsert({
          footer_brand_desc: form.brandDesc,
          footer_layanan_utama: form.LayananUtama,
          footer_address: form.address,
          footer_social_ig: form.socialIg,
          footer_social_tiktok: form.socialTiktok,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (error) {
        console.error("Error saving footer content:", error);
        alert("Gagal menyimpan perubahan!");
        return;
      }

      alert("Perubahan Footer disimpan!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving footer content:", error);
      alert("Gagal menyimpan perubahan!");
    }
  };

  const handleAddLayanan = () => {
    if (!newLayanan.trim()) return;
    setForm((p) => ({ ...p, LayananUtama: [...p.LayananUtama, newLayanan.trim()] }));
    setNewLayanan("");
  };

  const handleRemoveLayanan = (idx: number) => {
    setForm((p) => ({ ...p, LayananUtama: p.LayananUtama.filter((_, i) => i !== idx) }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Footer</h2>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Edit Konten
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Simpan</button>
            <button onClick={() => setIsEditing(false)} className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Batal</button>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-slate-900 rounded-xl p-6 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">Brand</p>
            <p className="text-slate-400 text-xs leading-relaxed">{form.brandDesc}</p>
            <div className="flex gap-2 mt-3">
              <a href={form.socialIg} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-xs hover:bg-slate-700">📷</a>
              <a href={form.socialTiktok} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-xs hover:bg-slate-700">🎵</a>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">Layanan Utama</p>
            <ul className="space-y-1">
              {form.LayananUtama.map((l, i) => (
                <li key={i} className="text-slate-400 text-xs flex items-center gap-1.5"><span>•</span>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">Kontak</p>
            <p className="text-slate-400 text-xs leading-relaxed">{form.address}</p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Brand</label>
            <textarea value={form.brandDesc} onChange={(e) => setForm((p) => ({ ...p, brandDesc: e.target.value }))} rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 resize-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">URL Instagram</label>
              <input type="text" value={form.socialIg} onChange={(e) => setForm((p) => ({ ...p, socialIg: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">URL TikTok</label>
              <input type="text" value={form.socialTiktok} onChange={(e) => setForm((p) => ({ ...p, socialTiktok: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Alamat</label>
            <textarea value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 resize-none" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Layanan Utama ({form.LayananUtama.length} item)</label>
            <div className="space-y-2">
              {form.LayananUtama.map((l, i) => (
                <div key={i} className="flex gap-2">
                  <input type="text" value={l} onChange={(e) => { const updated = [...form.LayananUtama]; updated[i] = e.target.value; setForm((p) => ({ ...p, LayananUtama: updated })); }} className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" />
                  <button onClick={() => handleRemoveLayanan(i)} className="text-red-500 hover:text-red-700 font-bold px-2">✕</button>
                </div>
              ))}
              <div className="flex gap-2">
                <input type="text" value={newLayanan} onChange={(e) => setNewLayanan(e.target.value)} placeholder="Tambah layanan..." className="flex-1 px-3 py-1.5 border border-dashed border-sky-400 rounded-lg text-sm focus:ring-2 focus:ring-sky-500" onKeyDown={(e) => e.key === "Enter" && handleAddLayanan()} />
                <button onClick={handleAddLayanan} className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium">+</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHome;