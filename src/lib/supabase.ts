import { createClient } from "@supabase/supabase-js";

// Mengambil URL dan Public Anon Key dari Environment Variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(
  supabaseUrl || "https://placeholder-project.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);

export interface SkkApplicantRow {
  id?: string;
  name: string;
  nik: string;
  email: string;
  phone: string;
  skema: string;
  status: "Menunggu" | "Terverifikasi" | "Lulus Uji" | "Ditolak";
  no_registrasi?: string;
  masa_berlaku?: string;
  catatan?: string;
  created_at?: string;
}

export interface LeveransierOrderRow {
  id?: string;
  client_name: string;
  item_name: string;
  volume: string;
  value_estimation?: string;
  status: "Draft" | "Diproses" | "Terkirim" | "Selesai";
  contact_phone?: string;
  delivery_location?: string;
  created_at?: string;
}