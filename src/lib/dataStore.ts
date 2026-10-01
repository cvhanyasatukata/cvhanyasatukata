// Shared data store untuk sinkronisasi Admin ↔ Publik
// Data disimpan di Supabase (cloud, permanen, multi-device)

import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState, useCallback, useRef } from "react";

export type ProjectIconKey = "sd" | "rektorat" | "pertanian" | "nikah" | "ponpes";

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  status: string;
  iconType: ProjectIconKey;
  iconBg: string;
  sort_order?: number;
  is_active?: boolean;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  sort_order?: number;
  is_active?: boolean;
}

export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  available: boolean;
  description: string;
  requirements: string[];
  sort_order?: number;
  is_active?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
  sort_order?: number;
  is_active?: boolean;
}

export interface BarePajakItem {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  location: string;
  year: string;
  status: string;
  iconType: ProjectIconKey;
  iconBg: string;
  sort_order?: number;
  is_active?: boolean;
}

// === Contact Info types ===
export interface ContactInfo {
  id: string;
  alamat: string;
  email: string;
  telepon: string;
  jam_operasional: string;
  updated_at: string;
}

// === DB row types (snake_case) ===
interface ProjectRow {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  status: string;
  icon_type: ProjectIconKey;
  icon_bg: string;
  sort_order: number;
  is_active: boolean;
}
interface ServiceRow {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  sort_order: number;
  is_active: boolean;
}
interface JobRow {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  available: boolean;
  sort_order: number;
  is_active: boolean;
}
interface NewsRow {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
  sort_order: number;
  is_active: boolean;
}
interface BarePajakRow {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  location: string;
  year: string;
  status: string;
  icon_type: ProjectIconKey;
  icon_bg: string;
  sort_order: number;
  is_active: boolean;
}

interface ContactInfoRow {
  id: string;
  alamat: string;
  email: string;
  telepon: string;
  jam_operasional: string;
  updated_at: string;
}

// === Mappers ===
const projectFromRow = (r: ProjectRow): Project => ({
  id: r.id,
  title: r.title,
  category: r.category,
  location: r.location,
  year: r.year,
  status: r.status,
  iconType: r.icon_type,
  iconBg: r.icon_bg,
});

const serviceFromRow = (r: ServiceRow): Service => ({
  id: r.id,
  icon: r.icon,
  title: r.title,
  description: r.description,
  features: r.features || [],
});

const jobFromRow = (r: JobRow): JobPosition => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  type: r.type,
  location: r.location,
  available: r.available,
  description: r.description,
  requirements: r.requirements || [],
});

const newsFromRow = (r: NewsRow): NewsItem => ({
  id: r.id,
  title: r.title,
  category: r.category,
  date: r.date,
  author: r.author,
  excerpt: r.excerpt,
  content: r.content,
  published: r.published,
});

const barePajakFromRow = (r: BarePajakRow): BarePajakItem => ({
  id: r.id,
  title: r.title,
  description: r.description,
  content: r.content,
  category: r.category,
  location: r.location,
  year: r.year,
  status: r.status,
  iconType: r.icon_type,
  iconBg: r.icon_bg,
});

// === Default data (untuk seed) ===
const defaultProjects: Omit<ProjectRow, never>[] = [
  { id: "proj-001", title: "Revitasi SD Negeri 1 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", icon_type: "sd", icon_bg: "bg-gradient-to-br from-amber-400 to-orange-600", sort_order: 1, is_active: true },
  { id: "proj-002", title: "Revitasi SD Negeri 2 Calang", category: "Kontraktor", location: "Calang", year: "2024", status: "Selesai", icon_type: "sd", icon_bg: "bg-gradient-to-br from-amber-500 to-red-600", sort_order: 2, is_active: true },
  { id: "proj-003", title: "Pembangunan Gedung Rektorat (ISBI)", category: "Kontraktor", location: "Banda Aceh", year: "2023", status: "Selesai", icon_type: "rektorat", icon_bg: "bg-gradient-to-br from-sky-500 to-blue-800", sort_order: 3, is_active: true },
  { id: "proj-004", title: "Pembangunan Prasarana Pertanian", category: "Kontraktor", location: "Aceh", year: "2023", status: "Selesai", icon_type: "pertanian", icon_bg: "bg-gradient-to-br from-emerald-500 to-green-800", sort_order: 4, is_active: true },
  { id: "proj-005", title: "Pembangunan Gedung Balai Nikah dan Manasik Haji KUA Kec.Tadu Raya", category: "Kontraktor", location: "Tadu Raya, Nagan Raya", year: "2020", status: "Selesai", icon_type: "nikah", icon_bg: "bg-gradient-to-br from-violet-500 to-purple-800", sort_order: 5, is_active: true },
  { id: "proj-006", title: "Pembangunan Rumah Susun Ponpes Mu'jizatul Qur'an", category: "Kontraktor", location: "Banda Aceh", year: "2022", status: "Selesai", icon_type: "ponpes", icon_bg: "bg-gradient-to-br from-rose-500 to-pink-800", sort_order: 6, is_active: true },
];

const defaultServices: Omit<ServiceRow, never>[] = [
  { id: "srv-001", icon: "Building2", title: "Kontraktor Gedung", description: "Pelayanan konstruksi umum yang mencakup pembangunan, perbaikan, dan pemeliharaan berbagai jenis proyek bangunan dengan standar mutu tinggi dan tepat waktu.", features: ["Manajemen Proyek Terpadu", "Pelaksanaan Sesuai Standar SNI", "Pengawasan Mutu & Waktu"], sort_order: 1, is_active: true },
  { id: "srv-002", icon: "PencilRuler", title: "Rancang dan Bangun", description: "Layanan desain dan konstruksi terintegrasi dari konsep gambar kerja hingga pelaksanaan pembangunan, memberikan solusi efisien dengan satu pintu koordinasi.", features: ["Desain Arsitektur & Struktur", "Gambar Kerja (DED) & RAB", "Eksekusi Pembangunan Terkoordinasi"], sort_order: 2, is_active: true },
  { id: "srv-003", icon: "HardHat", title: "Pekerjaan Sipil", description: "Spesialisasi pekerjaan infrastruktur sipil seperti jalan, jembatan, drainase, dan pekerjaan tanah dengan tenaga ahli berpengalaman dan peralatan modern.", features: ["Pekerjaan Jalan & Jembatan", "Saluran Drainase & Irigasi", "Pekerjaan Tanah & Pondasi"], sort_order: 3, is_active: true },
  { id: "srv-004", icon: "GraduationCap", title: "Program Magang", description: "Program magang bagi mahasiswa dan fresh graduate untuk mendapatkan pengalaman kerja nyata di bidang konstruksi, didukung bimbingan dari praktisi profesional.", features: ["Bimbingan Praktisi Profesional", "Pengalaman Kerja Lapangan", "Sertifikat & Portofolio Proyek"], sort_order: 4, is_active: true },
];

const defaultJobs: Omit<JobRow, never>[] = [
  { id: "job-001", slug: "project-manager", title: "Project Manager", type: "Full Time", location: "Banda Aceh", description: "Memimpin dan mengelola proyek konstruksi dari awal hingga selesai.", requirements: ["S1 Teknik Sipil/Arsitektur", "Min. 5 tahun pengalaman", "Memahami K3 Konstruksi"], available: false, sort_order: 1, is_active: true },
  { id: "job-002", slug: "site-manager", title: "Site Manager", type: "Full Time", location: "Banda Aceh", description: "Mengelola operasional lapangan dan mengkoordinasikan tim proyek.", requirements: ["S1 Teknik Sipil", "Min. 3 tahun pengalaman", "Menguasai Ms. Project & AutoCAD"], available: false, sort_order: 2, is_active: true },
  { id: "job-003", slug: "drafter", title: "Drafter / Juru Gambar", type: "Full Time", location: "Banda Aceh", description: "Membuat gambar kerja teknis untuk proyek konstruksi.", requirements: ["D3/S1 Teknik Sipil/Arsitektur", "Menguasai AutoCAD & SketchUp"], available: false, sort_order: 3, is_active: true },
  { id: "job-004", slug: "estimator", title: "Estimator / Quantity Surveyor", type: "Full Time", location: "Banda Aceh", description: "Menyusun RAB dan melakukan estimasi biaya proyek.", requirements: ["S1 Teknik Sipil", "Menguasai RAB & Analisa Harga Satuan"], available: false, sort_order: 4, is_active: true },
  { id: "job-005", slug: "site-engineer", title: "Site Engineer", type: "Full Time", location: "Site Project", description: "Mengawasi pelaksanaan teknis di lapangan.", requirements: ["S1 Teknik Sipil", "Min. 2 tahun pengalaman"], available: false, sort_order: 5, is_active: true },
  { id: "job-006", slug: "qc", title: "Quality Control (QC)", type: "Full Time", location: "Banda Aceh", description: "Mengawasi dan memastikan mutu pekerjaan sesuai standar.", requirements: ["S1 Teknik Sipil", "Menguasai standar mutu SNI"], available: false, sort_order: 6, is_active: true },
  { id: "job-007", slug: "hse", title: "HSE Officer", type: "Full Time", location: "Banda Aceh", description: "Memastikan standar K3 dan keselamatan kerja di lapangan.", requirements: ["S1 Teknik/Kesehatan Masyarakat", "Sertifikat AK3 Umum"], available: false, sort_order: 7, is_active: true },
  { id: "job-008", slug: "logistik", title: "Staff Logistik & Pengadaan", type: "Full Time", location: "Banda Aceh", description: "Mengelola logistik material dan pengadaan barang proyek.", requirements: ["D3/S1 Manajemen/Teknik", "Memahami supply chain"], available: false, sort_order: 8, is_active: true },
  { id: "job-009", slug: "admin-proyek", title: "Admin Proyek", type: "Full Time", location: "Banda Aceh", description: "Mengelola administrasi dan dokumentasi proyek.", requirements: ["D3/S1 Administrasi", "Menguasai Ms. Office"], available: false, sort_order: 9, is_active: true },
  { id: "job-010", slug: "finance", title: "Staff Finance & Accounting", type: "Full Time", location: "Banda Aceh", description: "Mengelola keuangan dan pembukuan perusahaan.", requirements: ["S1 Akuntansi/Keuangan", "Menguasai software akuntansi"], available: false, sort_order: 10, is_active: true },
  { id: "job-011", slug: "marketing", title: "Marketing & Business Development", type: "Full Time", location: "Banda Aceh", description: "Mengembangkan bisnis dan mencari peluang proyek baru.", requirements: ["S1 Marketing/Manajemen/Teknik", "Komunikatif"], available: false, sort_order: 11, is_active: true },
  { id: "job-012", slug: "operator", title: "Operator Alat Berat", type: "Kontrak", location: "Site Project", description: "Mengoperasikan alat berat untuk proyek konstruksi.", requirements: ["Sertifikat Operator Alat Berat", "Pengalaman 3 tahun"], available: false, sort_order: 12, is_active: true },
  { id: "job-013", slug: "mekanik", title: "Mekanik Alat Berat", type: "Kontrak", location: "Banda Aceh", description: "Melakukan pemeliharaan dan perbaikan alat berat.", requirements: ["SMK/D3 Teknik Mesin", "Pengalaman 3 tahun"], available: false, sort_order: 13, is_active: true },
  { id: "job-014", slug: "teknisi-listrik", title: "Teknisi Listrik", type: "Kontrak", location: "Banda Aceh", description: "Melakukan instalasi dan pemeliharaan sistem kelistrikan.", requirements: ["SMK/D3 Teknik Elektro", "Sertifikat kelistrikan"], available: false, sort_order: 14, is_active: true },
  { id: "job-015", slug: "tukang", title: "Tukang Bangunan", type: "Harian Lepas", location: "Banda Aceh", description: "Melakukan pekerjaan konstruksi fisik di lapangan.", requirements: ["Pengalaman 2 tahun", "Mampu bekerja tim"], available: false, sort_order: 15, is_active: true },
  { id: "job-016", slug: "supervisor", title: "Supervisor Lapangan", type: "Full Time", location: "Banda Aceh", description: "Mengawasi dan mengarahkan tim kerja di lapangan.", requirements: ["D3/S1 Teknik Sipil", "Pengalaman 3 tahun"], available: false, sort_order: 16, is_active: true },
  { id: "job-017", slug: "magang", title: "Program Magang Mahasiswa", type: "Magang", location: "Banda Aceh", description: "Program magang untuk mahasiswa teknik.", requirements: ["Mahasiswa aktif D3/S1 Teknik", "Semester 5 ke atas"], available: false, sort_order: 17, is_active: true },
  { id: "job-018", slug: "driver", title: "Driver / Sopir", type: "Full Time", location: "Banda Aceh", description: "Mengemudikan kendaraan operasional perusahaan.", requirements: ["SIM A/B1", "Pengalaman 3 tahun"], available: false, sort_order: 18, is_active: true },
];

const defaultBarePajak: Omit<BarePajakRow, never>[] = [
  { id: "bp-001", title: "Pajak Bumi dan Bangunan (PBB)", description: "Pajak yang dikenakan atas bumi dan/atau bangunan yang dimiliki, dikuasai, dan/atau dimanfaatkan oleh orang pribadi atau badan.", content: "Pajak Bumi dan Bangunan (PBB) adalah pajak yang dikenakan atas bumi dan/atau bangunan yang dimiliki, dikuasai, dan/atau dimanfaatkan oleh orang pribadi atau badan. PBB merupakan pajak daerah yang menjadi sumber pendapatan asli daerah (PAD).", category: "Pajak Daerah", location: "Seluruh Indonesia", year: "2024", status: "Aktif", icon_type: "sd", icon_bg: "bg-gradient-to-br from-emerald-500 to-teal-800", sort_order: 1, is_active: true },
  { id: "bp-002", title: "Pajak Penghasilan (PPh) Pasal 22", description: "Pajak penghasilan yang dipungut oleh pihak ketiga (pemungut) dari pembeli barang atau penerima jasa.", content: "PPh Pasal 22 adalah pajak penghasilan yang dipungut oleh pihak ketiga (pemungut) dari pembeli barang atau penerima jasa. Pemungut PPh Pasal 22 adalah instansi pemerintah, badan usaha, atau orang pribadi yang ditunjuk untuk memungut pajak.", category: "Pajak Pusat", location: "Seluruh Indonesia", year: "2024", status: "Aktif", icon_type: "rektorat", icon_bg: "bg-gradient-to-br from-sky-500 to-blue-800", sort_order: 2, is_active: true },
  { id: "bp-003", title: "Pajak Pertambahan Nilai (PPN)", description: "Pajak yang dikenakan atas penyerahan Barang Kena Pajak (BKP) dan/atau Jasa Kena Pajak (JKP) di dalam Daerah Pabean.", content: "Pajak Pertambahan Nilai (PPN) adalah pajak yang dikenakan atas penyerahan Barang Kena Pajak (BKP) dan/atau Jasa Kena Pajak (JKP) di dalam Daerah Pabean. PPN merupakan pajak tidak langsung yang dibebankan kepada konsumen.", category: "Pajak Pusat", location: "Seluruh Indonesia", year: "2024", status: "Aktif", icon_type: "pertanian", icon_bg: "bg-gradient-to-br from-amber-500 to-orange-600", sort_order: 3, is_active: true },
  { id: "bp-004", title: "Pajak Kendaraan Bermotor (PKB)", description: "Pajak yang dikenakan atas kepemilikan kendaraan bermotor yang dikuasai dan/atau dimanfaatkan oleh orang pribadi atau badan.", content: "Pajak Kendaraan Bermotor (PKB) adalah pajak yang dikenakan atas kepemilikan kendaraan bermotor yang dikuasai dan/atau dimanfaatkan oleh orang pribadi atau badan. PKB merupakan pajak daerah yang dikelola oleh Dinas Pendapatan Daerah.", category: "Pajak Daerah", location: "Seluruh Indonesia", year: "2024", status: "Aktif", icon_type: "nikah", icon_bg: "bg-gradient-to-br from-violet-500 to-purple-800", sort_order: 4, is_active: true },
  { id: "bp-005", title: "Bea Perolehan Hak Atas Tanah dan Bangunan (BPHTB)", description: "Pajak yang dikenakan atas perolehan hak atas tanah dan/atau bangunan.", content: "Bea Perolehan Hak Atas Tanah dan Bangunan (BPHTB) adalah pajak yang dikenakan atas perolehan hak atas tanah dan/atau bangunan. BPHTB dibayar oleh pihak yang memperoleh hak atas tanah dan/atau bangunan.", category: "Pajak Daerah", location: "Seluruh Indonesia", year: "2024", status: "Aktif", icon_type: "ponpes", icon_bg: "bg-gradient-to-br from-rose-500 to-pink-800", sort_order: 5, is_active: true },
];

// === API ===
async function fetchAll<T>(table: string, orderBy = "sort_order"): Promise<T[]> {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(orderBy, { ascending: true });
  if (error) {
    console.error(`[dataStore] fetch ${table} error:`, error);
    return [];
  }
  return (data || []) as T[];
}

async function seedIfEmpty() {
  const [p, s, j, bp] = await Promise.all([
    fetchAll<ProjectRow>("projects"),
    fetchAll<ServiceRow>("services"),
    fetchAll<JobRow>("job_positions"),
    fetchAll<BarePajakRow>("bare_pajak"),
  ]);
  if (p.length === 0) {
    await supabase.from("projects").insert(defaultProjects);
  }
  if (s.length === 0) {
    await supabase.from("services").insert(defaultServices);
  }
  if (j.length === 0) {
    await supabase.from("job_positions").insert(defaultJobs);
  }
  if (bp.length === 0) {
    await supabase.from("bare_pajak").insert(defaultBarePajak);
  }
  // News: seed 1 default jika kosong
  const n = await fetchAll<NewsRow>("news");
  if (n.length === 0) {
    await supabase.from("news").insert([{
      title: "Warta & Kabar Terbaru Sedang Disiapkan",
      category: "Pengumuman",
      date: new Date().toISOString().split("T")[0],
      author: "Admin HSK",
      excerpt: "Tim kami sedang menyiapkan konten berita dan pengumuman terbaru untuk Anda.",
      content: "Nantikan update terbaru dari kami terkait proyek, pencapaian, dan pengumuman resmi CV Hanya Satu Kata.",
      published: true,
      sort_order: 1,
      is_active: true,
    }]);
  }
}

let seeded = false;
export async function ensureSeeded() {
  if (seeded) return;
  seeded = true;
  try {
    await seedIfEmpty();
  } catch (e) {
    console.error("[dataStore] seed error", e);
  }
}

// === Public CRUD API ===
export const dataStore = {
  // Projects
  async getProjects(): Promise<Project[]> {
    await ensureSeeded();
    const rows = await fetchAll<ProjectRow>("projects");
    return rows.map(projectFromRow);
  },
  async upsertProject(p: Project) {
    const row = {
      id: p.id,
      title: p.title,
      category: p.category,
      location: p.location,
      year: p.year,
      status: p.status,
      icon_type: p.iconType,
      icon_bg: p.iconBg,
    };
    const { error } = await supabase.from("projects").upsert([row]);
    if (error) throw error;
  },
  async deleteProject(id: string) {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw error;
  },
  async resetProjects() {
    await supabase.from("projects").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("projects").insert(defaultProjects);
  },

  // Services
  async getServices(): Promise<Service[]> {
    await ensureSeeded();
    const rows = await fetchAll<ServiceRow>("services");
    return rows.map(serviceFromRow);
  },
  async upsertService(s: Service) {
    const row = {
      id: s.id,
      icon: s.icon,
      title: s.title,
      description: s.description,
      features: s.features,
    };
    const { error } = await supabase.from("services").upsert([row]);
    if (error) throw error;
  },
  async deleteService(id: string) {
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) throw error;
  },
  async resetServices() {
    await supabase.from("services").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("services").insert(defaultServices);
  },

  // Jobs
  async getJobs(): Promise<JobPosition[]> {
    await ensureSeeded();
    const rows = await fetchAll<JobRow>("job_positions");
    return rows.map(jobFromRow);
  },
  async upsertJob(j: JobPosition) {
    const row = {
      id: j.id,
      slug: j.slug,
      title: j.title,
      type: j.type,
      location: j.location,
      description: j.description,
      requirements: j.requirements,
      available: j.available,
    };
    const { error } = await supabase.from("job_positions").upsert([row]);
    if (error) throw error;
  },
  async deleteJob(id: string) {
    const { error } = await supabase.from("job_positions").delete().eq("id", id);
    if (error) throw error;
  },
  async resetJobs() {
    await supabase.from("job_positions").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("job_positions").insert(defaultJobs);
  },

  // News
  async getNews(): Promise<NewsItem[]> {
    await ensureSeeded();
    const rows = await fetchAll<NewsRow>("news");
    return rows.map(newsFromRow);
  },
  async upsertNews(n: NewsItem) {
    const row = {
      id: n.id,
      title: n.title,
      category: n.category,
      date: n.date,
      author: n.author,
      excerpt: n.excerpt,
      content: n.content,
      published: n.published,
    };
    const { error } = await supabase.from("news").upsert([row]);
    if (error) throw error;
  },
  async deleteNews(id: string) {
    const { error } = await supabase.from("news").delete().eq("id", id);
    if (error) throw error;
  },
  async resetNews() {
      await supabase.from("news").delete().neq("id", "00000000-0000-0000-0000-000000000000");
      await supabase.from("news").insert([{
        title: "Warta & Kabar Terbaru Sedang Disiapkan",
        category: "Pengumuman",
        date: new Date().toISOString().split("T")[0],
        author: "Admin HSK",
        excerpt: "Tim kami sedang menyiapkan konten berita dan pengumuman terbaru untuk Anda.",
        content: "Nantikan update terbaru dari kami terkait proyek, pencapaian, dan pengumuman resmi CV Hanya Satu Kata.",
        published: true,
        sort_order: 1,
        is_active: true,
      }]);
  },

  // Bare Pajak
    async getBarePajak(): Promise<BarePajakItem[]> {
      await ensureSeeded();
      const rows = await fetchAll<BarePajakRow>("bare_pajak");
      return rows.map(barePajakFromRow);
    },
  async upsertBarePajak(b: BarePajakItem) {
    const row = {
      id: b.id,
      title: b.title,
      description: b.description,
      content: b.content,
      category: b.category,
      location: b.location,
      year: b.year,
      status: b.status,
      icon_type: b.iconType,
      icon_bg: b.iconBg,
    };
    const { error } = await supabase.from("bare_pajak").upsert([row]);
    if (error) throw error;
  },
  async deleteBarePajak(id: string) {
    const { error } = await supabase.from("bare_pajak").delete().eq("id", id);
    if (error) throw error;
  },
  async resetBarePajak() {
    await supabase.from("bare_pajak").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("bare_pajak").insert(defaultBarePajak);
  },
};

// === React hook untuk sinkronisasi ===
export function useSupabaseData<T>(
  fetcher: () => Promise<T[]>,
  deps: string[] = []
): { data: T[]; loading: boolean; refresh: () => Promise<void> } {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const fetcherRef = useRef(fetcher);
  const depsRef = useRef(deps);
  useEffect(() => {
    fetcherRef.current = fetcher;
    depsRef.current = deps;
  });

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetcherRef.current();
      setData(result);
    } catch (e) {
      console.error("[useSupabaseData] error:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const depsKey = deps.join("-");

  useEffect(() => {
    refresh();
    // Real-time subscription
    const channelName = `hsk-data-changes-${depsKey}`;
    const channel = supabase
      .channel(channelName)
      .on("postgres_changes", { event: "*", schema: "public", table: depsRef.current[0] || "" }, () => {
        refresh();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refresh, depsKey]);

  return { data, loading, refresh };
}