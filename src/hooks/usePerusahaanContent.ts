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

const defaults = {
  profil: {
    judul: "Profil Perusahaan",
    subtitle: "Mengenal lebih dekat sejarah, visi misi, struktur organisasi, dan pencapaian CV Hanya Satu Kata sebagai kontraktor dan leveransier terpercaya.",
    konten: "CV HANYA SATU KATA didirikan dengan tekad sederhana namun besar: memberikan layanan terbaik tanpa kompromi di industri konstruksi, leveransier, dan pengembangan SDM konstruksi nasional.",
  },
  visiMisi: {
      heading: "Fondasi yang Membawa Arah",
      visi: "Menjadi penyedia jasa konstruksi dan pengadaan yang paling kredibel dengan reputasi komitmen, ketepatan, dan keandalan eksekusi tanpa kompromi.",
      misi: "1. Konsistensi Janji Teknis - Menjaga keselarasan antara janji teknis, spesifikasi kerja, dan realizeasi hasil di lapangan secara konsisten.\n2. Tepat Mutu, Volume & Waktu - Menyelesaikan setiap proyek secara tepat mutu, tepat volume, dan tepat waktu tanpa kompromi kualitas.\n3. Kultur Tim Disiplin - Mengembangkan kultur kerja tim yang disiplin, responsif, dan memegang teguh etika profesi di setiap aspek.",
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

async function fetchPerusahaanContent() {
  try {
    const { data, error } = await supabase
      .from('perusahaan')
      .select('*')
      .single();

    if (error || !data) {
      return {
        profil: defaults.profil,
        visiMisi: defaults.visiMisi,
        nilaiInti: defaults.nilaiInti,
        strategi: defaults.strategi,
      };
    }

    const jsonParse = <T,>(raw: unknown, fallback: T): T => {
      try {
        if (raw == null) return fallback;
        return JSON.parse(String(raw)) as T;
      } catch {
        return fallback;
      }
    };

    return {
      profil: {
        judul: data.profil_judul || defaults.profil.judul,
        subtitle: data.profil_subtitles || defaults.profil.subtitle,
        konten: data.profil_konten || defaults.profil.konten,
      },
      visiMisi: {
        heading: data.visi_misi_heading || defaults.visiMisi.heading,
        visi: data.visi || defaults.visiMisi.visi,
        misi: data.misi || defaults.visiMisi.misi,
      },
      nilaiInti: Array.isArray(data.nilai_inti) ? data.nilai_inti : jsonParse(data.nilai_inti, defaults.nilaiInti),
      strategi: Array.isArray(data.strategi) ? data.strategi : jsonParse(data.strategi, defaults.strategi),
    };
  } catch (error) {
    console.error("Error fetching perusahaan content:", error);
    return {
      profil: defaults.profil,
      visiMisi: defaults.visiMisi,
      nilaiInti: defaults.nilaiInti,
      strategi: defaults.strategi,
    };
  }
}

function createRealtimeChannel(channelName: string, onChange: () => void) {
  const channel = supabase.channel(channelName);
  channel.on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'perusahaan' },
    onChange
  );
  channel.subscribe();
  return channel;
}

export function useProfilContent(): ProfilContent {
  const [content, setContent] = useState<ProfilContent>(defaults.profil);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      const data = await fetchPerusahaanContent();
      if (mounted) {
        setContent(data.profil);
      }
    };

    fetchData();

    const channel = createRealtimeChannel('perusahaan_profil_changes', () => {
      fetchData();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useVisiMisiContent(): VisiMisiContent {
  const [content, setContent] = useState<VisiMisiContent>(defaults.visiMisi);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      const data = await fetchPerusahaanContent();
      if (mounted) {
        setContent(data.visiMisi);
      }
    };

    fetchData();

    const channel = createRealtimeChannel('perusahaan_visimisi_changes', () => {
      fetchData();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useNilaiIntiContent(): NilaiIntiItem[] {
  const [content, setContent] = useState<NilaiIntiItem[]>(defaults.nilaiInti);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      const data = await fetchPerusahaanContent();
      if (mounted) {
        setContent(data.nilaiInti);
      }
    };

    fetchData();

    const channel = createRealtimeChannel('perusahaan_nilaiinti_changes', () => {
      fetchData();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useStrategiContent(): StrategiItem[] {
  const [content, setContent] = useState<StrategiItem[]>(defaults.strategi);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      const data = await fetchPerusahaanContent();
      if (mounted) {
        setContent(data.strategi);
      }
    };

    fetchData();

    const channel = createRealtimeChannel('perusahaan_strategi_changes', () => {
      fetchData();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}
