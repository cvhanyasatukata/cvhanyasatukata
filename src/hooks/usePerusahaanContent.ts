import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface ProfilContent {
  judul: string;
  subtitle: string;
  konten: string;
}

export interface VisiMisiContent {
  heading: string;
  visi: string;
  misi: string;
}

export interface NilaiIntiItem {
  id: number;
  title: string;
  desc: string;
}

export interface StrategiItem {
  id: number;
  title: string;
  desc: string;
}

export function useProfilContent(): ProfilContent {
  const [content, setContent] = useState<ProfilContent>({
    judul: "Profil Perusahaan",
    subtitle: "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
    konten: "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional.",
  });

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const { data, error } = await supabase
          .from('profil')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          // Keep default values
          return;
        }

        // Map database fields to interface
        setContent({
          judul: data.nama_perusahaan || "Profil Perusahaan",
          subtitle: data.tagline || "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
          konten: data.deskripsi || "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional.",
        });
      } catch (error) {
        console.error("Error fetching profil:", error);
        // Keep default values on error
      }
    };

    fetchProfil();

    // Listen for real-time changes
    const channel = supabase
      .channel('profil_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'profil' },
        () => {
          fetchProfil();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

// For now, I'll keep the other hooks using localStorage until I create the tables
// But I'll update them to use Supabase once the tables are created

const STORAGE_KEYS = {
  visiMisi: "hsk_perusahaan_visi_misi",
  nilaiInti: "hsk_perusahaan_nilai_inti",
  strategi: "hsk_perusahaan_strategi",
};

const defaults = {
  visiMisi: {
      heading: "Fondasi yang Membawa Arah",
      visi: "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.",
      misi: "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten.\\n2. Tepat Mutu, Volume & Waktu - Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu tanpa kompromi kualitas.\\n3. Kultur Tim Disiplin - Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi di setiap aspek.",
    },
  nilaiInti: [
    { id: 1, title: "Integritas Mutlak", desc: "Satu kata dengan perbuatan. Komitmen yang diberikan langsung ditunaikan tanpa alasan dan tanpa kompromi." },
    { id: 2, title: "Mutu Tanpa Tawar", desc: "Standar kualitas tertinggi di setiap proses — dari perencanaan hingga serah terima proyek." },
    { id: 3, title: "Tepat Waktu", desc: "Ketepatan waktu adalah kehormatan. Proyek selesai sesuai jadwal yang dijanjikan." },
    { id: 4, title: "Kepercayaan", desc: "Membangun hubungan jangka panjang berbasis kepercayaan, transparansi, dan saling menghargai." },
    { id: 5, title: "Inovasi Berkelanjutan", desc: "Terus belajar dan mengadopsi solusi terbaik untuk meningkatkan efisiensi dan hasil kerja." },
    { id: 6, title: "Tim yang Solid", desc: "Setiap anggota tim saling mendukung, berbagi pengetahuan, dan bekerja dengan sepenuh hati." },
  ],
  strategi: [
    { id: 1, title: "Kualitas Tanpa Kompromi", desc: "Setiap material, proses, dan hasil kerja melalui QC ketat berstandar nasional dan internasional." },
    { id: 2, title: "Efisiensi Biaya Proyek", desc: "Pengelolaan RAB yang transparan dan optimasi sumber daya untuk memberikan harga kompetitif." },
    { id: 3, title: "Pengembangan SDM Berkelanjutan", desc: "Investasi pelatihan dan sertifikasi berkelanjutan agar SDM selalu relevan dengan industri." },
  ],
};

function readContent<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) } as T;
  } catch {
    return fallback;
  }
}

export function useVisiMisiContent(): VisiMisiContent {
  const [content, setContent] = useState<VisiMisiContent>(() => readContent(STORAGE_KEYS.visiMisi, defaults.visiMisi));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.visiMisi, defaults.visiMisi));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_perusahaan_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_perusahaan_updated", update);
    };
  }, []);

  return content;
}

export function useNilaiIntiContent(): NilaiIntiItem[] {
  const [content, setContent] = useState<NilaiIntiItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.nilaiInti);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaults.nilaiInti;
      }
    }
    return defaults.nilaiInti;
  });

  useEffect(() => {
    const update = () => {
      const saved = localStorage.getItem(STORAGE_KEYS.nilaiInti);
      if (saved) {
        try {
          setContent(JSON.parse(saved));
        } catch {
          setContent(defaults.nilaiInti);
        }
      } else {
        setContent(defaults.nilaiInti);
      }
    };
    window.addEventListener("storage", update);
    window.addEventListener("hsk_perusahaan_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_perusahaan_updated", update);
    };
  }, []);

  return content;
}

export function useStrategiContent(): StrategiItem[] {
  const [content, setContent] = useState<StrategiItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.strategi);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaults.strategi;
      }
    }
    return defaults.strategi;
  });

  useEffect(() => {
    const update = () => {
      const saved = localStorage.getItem(STORAGE_KEYS.strategi);
      if (saved) {
        try {
          setContent(JSON.parse(saved));
        } catch {
          setContent(defaults.strategi);
        }
      } else {
        setContent(defaults.strategi);
      }
    };
    window.addEventListener("storage", update);
    window.addEventListener("hsk_perusahaan_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_perusahaan_updated", update);
    };
  }, []);

  return content;
}