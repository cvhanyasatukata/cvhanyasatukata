import { useEffect, useState } from "react";

export interface KontakContent {
  alamat: string[];
  email: string[];
  telepon: string[];
  jamOperasional: string[];
}

const STORAGE_KEY = "kontakInfo";

const defaults: KontakContent = {
  alamat: [
    "Jalan Kampus UNIDA Nomor 16",
    "Gampong Lamteumen Timur",
    "Kecamatan Jaya Baru",
    "Kota Banda Aceh, Aceh 23320"
  ],
  email: ["hanyasatukata@gmail.com"],
  telepon: ["+62 812-3456-7890", "+62 813-9876-5432"],
  jamOperasional: [
    "Senin - Jumat: 08.00 - 17.00 WIB",
    "Sabtu: 08.00 - 13.00 WIB",
    "Minggu & Hari Libur: Tutup"
  ]
};

function readKontak(): KontakContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      alamat: parsed.alamat || defaults.alamat,
      email: parsed.email || defaults.email,
      telepon: parsed.telepon || defaults.telepon,
      jamOperasional: parsed.jamOperasional || defaults.jamOperasional
    };
  } catch {
    return defaults;
  }
}

export function useKontakContent(): KontakContent {
  const [content, setContent] = useState<KontakContent>(() => readKontak());

  useEffect(() => {
    const update = () => setContent(readKontak());
    window.addEventListener("storage", update);
    window.addEventListener("hsk_kontak_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_kontak_updated", update);
    };
  }, []);

  return content;
}