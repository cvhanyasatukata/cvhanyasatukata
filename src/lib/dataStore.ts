// Shared data store untuk sinkronisasi Admin ↔ Publik
// Data disimpan di localStorage agar persist setelah refresh

export type ProjectIconKey = "sd" | "rektorat" | "pertanian" | "nikah" | "ponpes";

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  status: string;
  iconType: ProjectIconKey;
  iconBg: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  desc: string;
  features: string[];
}

export interface JobPosition {
  id: number;
  slug: string;
  title: string;
  type: string;
  location: string;
  available: boolean;
  description: string;
  requirements: string[];
}

export interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
}

const KEYS = {
  projects: "hsk_admin_projects",
  services: "hsk_admin_services",
  jobs: "hsk_admin_jobs",
  news: "hsk_admin_news",
};

// === Default data ===
export const defaultProjects: Project[] = [
  { id: 1, title: "Revitasi SD Negeri 1 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", iconType: "sd", iconBg: "bg-gradient-to-br from-amber-400 to-orange-600" },
  { id: 2, title: "Revitasi SD Negeri 2 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", iconType: "sd", iconBg: "bg-gradient-to-br from-amber-500 to-red-600" },
  { id: 3, title: "Pembangunan Gedung Rektorat (ISBI)", category: "Kontraktor", location: "Banda Aceh", year: "2023", status: "Selesai", iconType: "rektorat", iconBg: "bg-gradient-to-br from-sky-500 to-blue-800" },
  { id: 4, title: "Pembangunan Prasarana Pertanian", category: "Kontraktor", location: "Aceh", year: "2023", status: "Selesai", iconType: "pertanian", iconBg: "bg-gradient-to-br from-emerald-500 to-green-800" },
  { id: 5, title: "Pembangunan Gedung Balai Nikah dan Manasik Haji KUA Kec.Tadu Raya Kabupaten Nagan Raya", category: "Kontraktor", location: "Tadu Raya, Nagan Raya", year: "2020", status: "Selesai", iconType: "nikah", iconBg: "bg-gradient-to-br from-violet-500 to-purple-800" },
  { id: 6, title: "Pembangunan Rumah Susun Ponpes Mu'jizatul Qur'an Al - Hasanie Asy - Syafi'ie", category: "Kontraktor", location: "Banda Aceh", year: "2022", status: "Selesai", iconType: "ponpes", iconBg: "bg-gradient-to-br from-rose-500 to-pink-800" },
];

export const defaultServices: Service[] = [
  { id: 1, icon: "Building2", title: "Kontraktor Gedung", desc: "Pelayanan konstruksi umum yang mencakup pembangunan, perbaikan, dan pemeliharaan berbagai jenis proyek bangunan dengan standar mutu tinggi dan tepat waktu.", features: ["Manajemen Proyek Terpadu", "Pelaksanaan Sesuai Standar SNI", "Pengawasan Mutu & Waktu"] },
  { id: 2, icon: "PencilRuler", title: "Rancang dan Bangun", desc: "Layanan desain dan konstruksi terintegrasi dari konsep gambar kerja hingga pelaksanaan pembangunan, memberikan solusi efisien dengan satu pintu koordinasi.", features: ["Desain Arsitektur & Struktur", "Gambar Kerja (DED) & RAB", "Eksekusi Pembangunan Terkoordinasi"] },
  { id: 3, icon: "HardHat", title: "Pekerjaan Sipil", desc: "Spesialisasi pekerjaan infrastruktur sipil seperti jalan, jembatan, drainase, dan pekerjaan tanah dengan tenaga ahli berpengalaman dan peralatan modern.", features: ["Pekerjaan Jalan & Jembatan", "Saluran Drainase & Irigasi", "Pekerjaan Tanah & Pondasi"] },
  { id: 4, icon: "GraduationCap", title: "Program Magang", desc: "Program magang bagi mahasiswa dan fresh graduate untuk mendapatkan pengalaman kerja nyata di bidang konstruksi, didukung bimbingan dari praktisi profesional.", features: ["Bimbingan Praktisi Profesional", "Pengalaman Kerja Lapangan", "Sertifikat & Portofolio Proyek"] },
];

export const defaultJobs: JobPosition[] = [
  { id: 1, slug: "project-manager", title: "Project Manager", type: "Full Time", location: "Banda Aceh", available: false, description: "Memimpin dan mengelola proyek konstruksi dari awal hingga selesai.", requirements: ["S1 Teknik Sipil/Arsitektur", "Min. 5 tahun pengalaman", "Memahami K3 Konstruksi", "Bersedia ditempatkan di seluruh proyek"] },
  { id: 2, slug: "site-manager", title: "Site Manager", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengelola operasional lapangan dan mengkoordinasikan tim proyek.", requirements: ["S1 Teknik Sipil", "Min. 3 tahun pengalaman sebagai Site Manager", "Menguasai Ms. Project & AutoCAD"] },
  { id: 3, slug: "drafter", title: "Drafter / Juru Gambar", type: "Full Time", location: "Banda Aceh", available: false, description: "Membuat gambar kerja teknis untuk proyek konstruksi.", requirements: ["D3/S1 Teknik Sipil/Arsitektur", "Menguasai AutoCAD & SketchUp", "Teliti dan detail"] },
  { id: 4, slug: "estimator", title: "Estimator / Quantity Surveyor", type: "Full Time", location: "Banda Aceh", available: false, description: "Menyusun RAB dan melakukan estimasi biaya proyek.", requirements: ["S1 Teknik Sipil", "Menguasai RAB & Analisa Harga Satuan", "Min. 2 tahun pengalaman"] },
  { id: 5, slug: "logistik", title: "Staff Logistik & Pengadaan", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengelola logistik material dan pengadaan barang proyek.", requirements: ["D3/S1 Manajemen/Teknik", "Memahami supply chain", "Teliti dan negosiasi"] },
  { id: 6, slug: "hse", title: "HSE Officer", type: "Full Time", location: "Banda Aceh", available: false, description: "Memastikan standar K3 dan keselamatan kerja di lapangan.", requirements: ["S1 Teknik/ Kesehatan Masyarakat", "Sertifikat AK3 Umum", "Min. 2 tahun pengalaman"] },
  { id: 7, slug: "qc", title: "Quality Control (QC)", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengawasi dan memastikan mutu pekerjaan sesuai standar.", requirements: ["S1 Teknik Sipil", "Menguasai standar mutu SNI", "Min. 2 tahun pengalaman"] },
  { id: 8, slug: "admin-proyek", title: "Admin Proyek", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengelola administrasi dan dokumentasi proyek.", requirements: ["D3/S1 Administrasi", "Menguasai Ms. Office", "Disiplin dan rapi"] },
  { id: 9, slug: "finance", title: "Staff Finance & Accounting", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengelola keuangan dan pembukuan perusahaan.", requirements: ["S1 Akuntansi/Keuangan", "Menguasai software akuntansi", "Min. 2 tahun pengalaman"] },
  { id: 10, slug: "marketing", title: "Marketing & Business Development", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengembangkan bisnis dan mencari peluang proyek baru.", requirements: ["S1 Marketing/Manajemen/Teknik", "Komunikatif dan inisiatif tinggi", "Memiliki network konstruksi"] },
  { id: 11, slug: "teknisi-listrik", title: "Teknisi Listrik", type: "Kontrak", location: "Banda Aceh", available: false, description: "Melakukan instalasi dan pemeliharaan sistem kelistrikan.", requirements: ["SMK/D3 Teknik Elektro", "Memahami instalasi listrik gedung", "Sertifikat kelistrikan"] },
  { id: 12, slug: "operator-alat-berat", title: "Operator Alat Berat", type: "Kontrak", location: "Banda Aceh", available: false, description: "Mengoperasikan alat berat untuk proyek konstruksi.", requirements: ["Sertifikat Operator Alat Berat", "Pengalaman minimal 3 tahun", "Bersedia ditempatkan di seluruh proyek"] },
  { id: 13, slug: "tukang-batu", title: "Tukang Batu / Tukang Bangunan", type: "Harian Lepas", location: "Banda Aceh", available: false, description: "Melakukan pekerjaan konstruksi fisik di lapangan.", requirements: ["Pengalaman minimal 2 tahun", "Mampu bekerja tim", "Rajin dan disiplin"] },
  { id: 14, slug: "supervisor", title: "Supervisor Lapangan", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengawasi dan mengarahkan tim kerja di lapangan.", requirements: ["D3/S1 Teknik Sipil", "Pengalaman 3 tahun", "Leadership kuat"] },
  { id: 15, slug: "mekanik", title: "Mekanik Alat Berat", type: "Kontrak", location: "Banda Aceh", available: false, description: "Melakukan pemeliharaan dan perbaikan alat berat.", requirements: ["SMK/D3 Teknik Mesin", "Pengalaman min. 3 tahun", "Memahami hidrolik & diesel"] },
  { id: 16, slug: "programmer-magang", title: "Program Magang Mahasiswa", type: "Magang", location: "Banda Aceh", available: false, description: "Program magang untuk mahasiswa teknik.", requirements: ["Mahasiswa aktif D3/S1 Teknik", "Semester 5 ke atas", "Bersedia magang min. 3 bulan"] },
  { id: 17, slug: "security", title: "Security / Satpam Proyek", type: "Kontrak", location: "Banda Aceh", available: false, description: "Menjaga keamanan dan ketertiban di area proyek.", requirements: ["Minimal SMA/SMK", "Memiliki sertifikat satpam", "Jujur dan disiplin"] },
  { id: 18, slug: "driver", title: "Driver / Sopir", type: "Full Time", location: "Banda Aceh", available: false, description: "Mengemudikan kendaraan operasional perusahaan.", requirements: ["SIM A/B1", "Pengalaman min. 3 tahun", "Menguasai rute Aceh"] },
];

export const defaultNews: NewsItem[] = [
  { id: 1, title: "Warta & Kabar Terbaru Sedang Disiapkan", category: "Pengumuman", date: new Date().toISOString().split("T")[0], author: "Admin HSK", excerpt: "Tim kami sedang menyiapkan konten berita dan pengumuman terbaru untuk Anda.", content: "Nantikan update terbaru dari kami terkait proyek, pencapaian, dan pengumuman resmi CV Hanya Satu Kata.", published: true },
];

// === Generic helpers ===
function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Trigger event untuk sinkronisasi antar tab/komponen
    window.dispatchEvent(new CustomEvent("hsk_data_update", { detail: { key } }));
  } catch (e) {
    console.error("Failed to save", key, e);
  }
}

// === Public API ===
export const dataStore = {
  getProjects(): Project[] { return load(KEYS.projects, defaultProjects); },
  setProjects(v: Project[]) { save(KEYS.projects, v); },
  resetProjects() { save(KEYS.projects, defaultProjects); },

  getServices(): Service[] { return load(KEYS.services, defaultServices); },
  setServices(v: Service[]) { save(KEYS.services, v); },
  resetServices() { save(KEYS.services, defaultServices); },

  getJobs(): JobPosition[] { return load(KEYS.jobs, defaultJobs); },
  setJobs(v: JobPosition[]) { save(KEYS.jobs, v); },
  resetJobs() { save(KEYS.jobs, defaultJobs); },

  getNews(): NewsItem[] { return load(KEYS.news, defaultNews); },
  setNews(v: NewsItem[]) { save(KEYS.news, v); },
  resetNews() { save(KEYS.news, defaultNews); },
};

// React hook untuk auto re-render saat data berubah
import { useEffect, useState, useCallback } from "react";

export function useDataStore<T>(getter: () => T, deps: string[] = []): [T, () => void] {
  const [data, setData] = useState<T>(() => getter());

  const refresh = useCallback(() => setData(getter()), [getter]);

  useEffect(() => {
    refresh();
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || !detail.key || deps.includes(detail.key)) {
        refresh();
      }
    };
    window.addEventListener("hsk_data_update", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("hsk_data_update", handler);
      window.removeEventListener("storage", handler);
    };
  }, [refresh, deps.join(",")]);

  return [data, refresh];
}
