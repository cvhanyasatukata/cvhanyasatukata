import { useEffect, useState } from "react";

const STORAGE_KEYS = {
  hero: "hsk_home_hero",
  about: "hsk_home_about",
  maps: "hsk_home_maps",
  footer: "hsk_home_footer",
  header: "hsk_home_header",
};

export interface HeroContent {
  badge: string;
  title1: string;
  title2: string;
  title3: string;
  desc: string;
  bgImage: string;
}

export interface AboutContent {
  badge: string;
  heading: string;
  paragraph: string;
  imageUrl: string;
  badgeText: string;
  badgeSub: string;
  features: string[];
}

export interface MapsContent {
  embedUrl: string;
  mapsLink: string;
  locationName: string;
  locationCity: string;
}

export interface HeaderContent {
  email: string;
  postalCode: string;
  workingHours: string;
}

export interface FooterContent {
  brandDesc: string;
  LayananUtama: string[];
  address: string;
  socialIg: string;
  socialTiktok: string;
}

const defaults = {
  hero: {
    badge: "MEMBANGUN DENGAN KOMITMEN",
    title1: "KUALITAS.",
    title2: "INTEGRITAS.",
    title3: "CV HANYA SATU KATA.",
    desc: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
    bgImage: "/images/hero-background.png",
  },
  about: {
    badge: "PROFIL PERUSAHAAN",
    heading: "CV HANYA SATU KATA: Solusi Terintegrasi Contractor & Leveransier",
    paragraph:
      "CV HANYA SATU KATA beroperasi sebagai kontraktor umum (general contractor) dan leveransier terkemuka yang menyediakan jasa konstruksi terpadu dan penyediaan pasokan material proyek secara tepat waktu.",
    imageUrl:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
    badgeText: "Terpercaya",
    badgeSub: "Komitmen Kualitas Konstruksi & Pasokan Leveransier",
    features: [
      "Penyedia Jasa Konstruksi & Leveransier",
      "Suplai Material & Alat Berat Terlengkap",
      "Standar Mutu & Keselamatan K3 Ketat",
      "Tim Ahli & Tenaga Kerja Terlatih",
      "Jaminan Ketepatan Waktu & Anggaran",
    ],
  },
  maps: {
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890",
      mapsLink: "https://maps.app.goo.gl/KrjugLTQ99t8xb6e7",
      locationName: "CV HANYA SATU KATA",
      locationCity: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
    },
  header: {
    email: "hanyasatukata@gmail.com",
    postalCode: "23320",
    workingHours: "Senin - Sabtu: 08.00 - 17.30",
  },
  footer: {
    brandDesc:
      "Perusahaan General Contractor & Leveransier Suplai Material dan Alat Berat terpercaya di Indonesia.",
    LayananUtama: [
      "Kontraktor Gedung",
      "Pekerjaan Sipil",
      "Rancang dan Bangun",
      "Program Magang",
    ],
    address:
      "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
    socialIg: "https://instagram.com/cvhanyasatukata",
    socialTiktok: "https://tiktok.com/@cv.hanyasatukata",
  },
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

export function useHeroContent(): HeroContent {
  const [content, setContent] = useState<HeroContent>(() => readContent(STORAGE_KEYS.hero, defaults.hero));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.hero, defaults.hero));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_home_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_home_updated", update);
    };
  }, []);

  return content;
}

export function useAboutContent(): AboutContent {
  const [content, setContent] = useState<AboutContent>(() => readContent(STORAGE_KEYS.about, defaults.about));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.about, defaults.about));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_home_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_home_updated", update);
    };
  }, []);

  return content;
}

export function useMapsContent(): MapsContent {
  const [content, setContent] = useState<MapsContent>(() => readContent(STORAGE_KEYS.maps, defaults.maps));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.maps, defaults.maps));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_home_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_home_updated", update);
    };
  }, []);

  return content;
}

export function useHeaderContent(): HeaderContent {
  const [content, setContent] = useState<HeaderContent>(() => readContent(STORAGE_KEYS.header, defaults.header));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.header, defaults.header));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_home_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_home_updated", update);
    };
  }, []);

  return content;
}

export function useFooterContent(): FooterContent {
  const [content, setContent] = useState<FooterContent>(() => readContent(STORAGE_KEYS.footer, defaults.footer));

  useEffect(() => {
    const update = () => setContent(readContent(STORAGE_KEYS.footer, defaults.footer));
    window.addEventListener("storage", update);
    window.addEventListener("hsk_home_updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("hsk_home_updated", update);
    };
  }, []);

  return content;
}
