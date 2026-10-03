import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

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

export interface HomeContent {
  hero: HeroContent;
  about: AboutContent;
  maps: MapsContent;
  header: HeaderContent;
  footer: FooterContent;
}

const defaults: HomeContent = {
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
  },
  maps: {
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890",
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
  },
};

export function useHeroContent(): HeroContent {
  const [content, setContent] = useState<HeroContent>(defaults.hero);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setContent(defaults.hero);
          return;
        }

        setContent({
          badge: data.hero_badge || defaults.hero.badge,
          title1: data.hero_title1 || defaults.hero.title1,
          title2: data.hero_title2 || defaults.hero.title2,
          title3: data.hero_title3 || defaults.hero.title3,
          desc: data.hero_desc || defaults.hero.desc,
          bgImage: data.hero_bg_image || defaults.hero.bgImage,
        });
      } catch (error) {
        console.error("Error fetching hero:", error);
        setContent(defaults.hero);
      }
    };

    fetchHome();

    // Listen for real-time changes
    const channel = supabase
      .channel('home_hero_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'home_content' },
        () => {
          fetchHome();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useAboutContent(): AboutContent {
  const [content, setContent] = useState<AboutContent>(defaults.about);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setContent(defaults.about);
          return;
        }

        setContent({
          badge: data.about_badge || defaults.about.badge,
          heading: data.about_heading || defaults.about.heading,
          paragraph: data.about_paragraph || defaults.about.paragraph,
          imageUrl: data.about_image_url || defaults.about.imageUrl,
          badgeText: data.about_badge_text || defaults.about.badgeText,
          badgeSub: data.about_badge_sub || defaults.about.badgeSub,
          features: data.about_features || defaults.about.features,
        });
      } catch (error) {
        console.error("Error fetching about:", error);
        setContent(defaults.about);
      }
    };

    fetchHome();

    // Listen for real-time changes
    const channel = supabase
      .channel('home_about_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'home_content' },
        () => {
          fetchHome();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useMapsContent(): MapsContent {
  const [content, setContent] = useState<MapsContent>(defaults.maps);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setContent(defaults.maps);
          return;
        }

        setContent({
          embedUrl: data.maps_embed_url || defaults.maps.embedUrl,
          mapsLink: data.maps_link || defaults.maps.mapsLink,
          locationName: data.location_name || defaults.maps.locationName,
          locationCity: data.location_city || defaults.maps.locationCity,
        });
      } catch (error) {
        console.error("Error fetching maps:", error);
        setContent(defaults.maps);
      }
    };

    fetchHome();

    // Listen for real-time changes
    const channel = supabase
      .channel('home_maps_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'home_content' },
        () => {
          fetchHome();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useHeaderContent(): HeaderContent {
  const [content, setContent] = useState<HeaderContent>(defaults.header);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setContent(defaults.header);
          return;
        }

        setContent({
          email: data.header_email || defaults.header.email,
          postalCode: data.header_postal_code || defaults.header.postalCode,
          workingHours: data.header_working_hours || defaults.header.workingHours,
        });
      } catch (error) {
        console.error("Error fetching header:", error);
        setContent(defaults.header);
      }
    };

    fetchHome();

    // Listen for real-time changes
    const channel = supabase
      .channel('home_header_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'home_content' },
        () => {
          fetchHome();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}

export function useFooterContent(): FooterContent {
  const [content, setContent] = useState<FooterContent>(defaults.footer);

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const { data, error } = await supabase
          .from('home_content')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          setContent(defaults.footer);
          return;
        }

        setContent({
          brandDesc: data.footer_brand_desc || defaults.footer.brandDesc,
          LayananUtama: data.footer_layanan_utama || defaults.footer.LayananUtama,
          address: data.footer_address || defaults.footer.address,
          socialIg: data.footer_social_ig || defaults.footer.socialIg,
          socialTiktok: data.footer_social_tiktok || defaults.footer.socialTiktok,
        });
      } catch (error) {
        console.error("Error fetching footer:", error);
        setContent(defaults.footer);
      }
    };

    fetchHome();

    // Listen for real-time changes
    const channel = supabase
      .channel('home_footer_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'home_content' },
        () => {
          fetchHome();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}