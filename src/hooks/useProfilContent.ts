import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface ProfilContent {
  nama_perusahaan: string;
  tagline: string;
  deskripsi: string;
  alamat: string;
  telepon: string;
  email: string;
  maps_link: string;
  logo_url: string;
}

export const useProfilContent = (): ProfilContent => {
  const [content, setContent] = useState<ProfilContent>({
    nama_perusahaan: "CV HANYA SATU KATA",
    tagline: "Solusi Terintegrasi Contractor & Leveransier",
    deskripsi: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
    alamat: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
    telepon: "+62 812-3456-7890",
    email: "hanyasatukata@gmail.com",
    maps_link: "",
    logo_url: "",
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
          // Keep defaults
          return;
        }

        setContent({
          nama_perusahaan: data.nama_perusahaan || "CV HANYA SATU KATA",
          tagline: data.tagline || "Solusi Terintegrasi Contractor & Leveransier",
          deskripsi: data.deskripsi || "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
          alamat: data.alamat || "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
          telepon: data.telepon || "+62 812-3456-7890",
          email: data.email || "hanyasatukata@gmail.com",
          maps_link: data.maps_link || "",
          logo_url: data.logo_url || "",
        });
      } catch (error) {
        console.error("Error fetching profil:", error);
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
};