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

const defaults: ProfilContent = {
  nama_perusahaan: "CV HANYA SATU KATA",
  tagline: "Solusi Terintegrasi Contractor & Leveransier",
  deskripsi: "Kami adalah partner terpercaya dalam konstruksi dan penyediaan material dengan standar tinggi, tepat waktu, dan harga kompetitif.",
  alamat: "Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320",
  telepon: "+62 812-3456-7890",
  email: "hanyasatukata@gmail.com",
  maps_link: "",
  logo_url: "",
};

function createRealtimeChannel(channelName: string, onChange: () => void) {
  const channel = supabase.channel(channelName);
  channel.on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'profil' },
    onChange
  );
  channel.subscribe();
  return channel;
}

export const useProfilContent = (): ProfilContent => {
  const [content, setContent] = useState<ProfilContent>(defaults);

  useEffect(() => {
    let mounted = true;

    const fetchProfil = async () => {
      try {
        const { data, error } = await supabase
          .from('profil')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          return;
        }

        if (mounted) {
          setContent({
            nama_perusahaan: data.nama_perusahaan || defaults.nama_perusahaan,
            tagline: data.tagline || defaults.tagline,
            deskripsi: data.deskripsi || defaults.deskripsi,
            alamat: data.alamat || defaults.alamat,
            telepon: data.telepon || defaults.telepon,
            email: data.email || defaults.email,
            maps_link: data.maps_link || defaults.maps_link,
            logo_url: data.logo_url || defaults.logo_url,
          });
        }
      } catch (error) {
        console.error("Error fetching profil:", error);
      }
    };

    fetchProfil();

    const channel = createRealtimeChannel('profil_changes', () => {
      fetchProfil();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
};