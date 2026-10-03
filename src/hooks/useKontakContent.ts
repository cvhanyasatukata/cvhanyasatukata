import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface KontakItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  details: string[];
}

export interface KontakContent {
  contactInfo: KontakItem[];
}

const defaults: KontakContent = {
  contactInfo: [
    {
      icon: () => null,
      title: "Alamat Kantor",
      details: [
        "Jalan Kampus UNIDA Nomor 16",
        "Gampong Lamteumen Timur",
        "Kecamatan Jaya Baru",
        "Kota Banda Aceh, Aceh 23320"
      ]
    },
    {
      icon: () => null,
      title: "Email",
      details: ["hanyasatukata@gmail.com"]
    },
    {
      icon: () => null,
      title: "Telepon / WhatsApp",
      details: ["+62 812-3456-7890", "+62 813-9876-5432"]
    },
    {
      icon: () => null,
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 08.00 - 17.00 WIB",
        "Sabtu: 08.00 - 13.00 WIB",
        "Minggu & Hari Libur: Tutup"
      ]
    }
  ]
};

function createRealtimeChannel(channelName: string, onChange: () => void) {
  const channel = supabase.channel(channelName);
  channel.on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'kontak' },
    onChange
  );
  channel.subscribe();
  return channel;
}

export function useKontakContent(): KontakContent {
  const [content, setContent] = useState<KontakContent>(defaults);

  useEffect(() => {
    let mounted = true;

    const fetchKontak = async () => {
      try {
        const { data, error } = await supabase
          .from('kontak')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (error || !data) {
          if (mounted) {
            setContent(defaults);
          }
          return;
        }

        if (mounted) {
          const kontakData: KontakContent = {
            contactInfo: [
              {
                icon: () => null,
                title: "Alamat Kantor",
                details: data.alamat || []
              },
              {
                icon: () => null,
                title: "Email",
                details: data.email || []
              },
              {
                icon: () => null,
                title: "Telepon / WhatsApp",
                details: data.telepon || []
              },
              {
                icon: () => null,
                title: "Jam Operasional",
                details: data.jam_operasional || []
              }
            ]
          };
          setContent(kontakData);
        }
      } catch (error) {
        console.error("Error fetching kontak:", error);
        if (mounted) {
          setContent(defaults);
        }
      }
    };

    fetchKontak();

    const channel = createRealtimeChannel('kontak_changes', () => {
      fetchKontak();
    });

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return content;
}