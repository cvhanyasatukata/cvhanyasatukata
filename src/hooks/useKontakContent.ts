import { useEffect, useState } from "react";

export interface KontakItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  details: string[];
}

export interface KontakContent {
  contactInfo: KontakItem[];
}

const STORAGE_KEY = "kontakInfo";

const defaults: KontakContent = {
  contactInfo: [
    {
      icon: () => null, // Placeholder, will be replaced in component
      title: "Alamat Kantor",
      details: [
        "Jalan Kampus UNIDA Nomor 16",
        "Gampong Lamteumen Timur",
        "Kecamatan Jaya Baru",
        "Kota Banda Aceh, Aceh 23320"
      ]
    },
    {
      icon: () => null, // Placeholder
      title: "Email",
      details: ["hanyasatukata@gmail.com"]
    },
    {
      icon: () => null, // Placeholder
      title: "Telepon / WhatsApp",
      details: ["+62 812-3456-7890", "+62 813-9876-5432"]
    },
    {
      icon: () => null, // Placeholder
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 08.00 - 17.00 WIB",
        "Sabtu: 08.00 - 13.00 WIB",
        "Minggu & Hari Libur: Tutup"
      ]
    }
  ]
};

function readContent(): KontakContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    
    // Transform from admin format to public format
    if (parsed.alamat !== undefined && parsed.email !== undefined) {
      return {
        contactInfo: [
          {
            icon: () => null, // MapPinIcon will be imported in component
            title: "Alamat Kantor",
            details: parsed.alamat
          },
          {
            icon: () => null, // MailIcon
            title: "Email",
            details: parsed.email
          },
          {
            icon: () => null, // PhoneIcon
            title: "Telepon / WhatsApp",
            details: parsed.telepon
          },
          {
            icon: () => null, // ClockIcon
            title: "Jam Operasional",
            details: parsed.jamOperasional
          }
        ]
      };
    }
    
    // If already in public format
    return { ...defaults, ...parsed } as KontakContent;
  } catch {
    return defaults;
  }
}

export function useKontakContent(): KontakContent {
  const [content, setContent] = useState<KontakContent>(() => readContent());

  useEffect(() => {
    const update = () => setContent(readContent());
    window.addEventListener("storage", update);
    window.addEventListener("hsk_kontak_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_kontak_updated", update);
    };
  }, []);

  return content;
}