import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface Proyek {
  id: string;
  judul: string;
  deskripsi: string;
  lokasi: string;
  tahun: number;
  gambar_url: string;
  kategori: string;
  status: string;
  urutan: number;
}

export function useProyekContent(): Proyek[] {
  const [proyek, setProyek] = useState<Proyek[]>([]);

  useEffect(() => {
    const fetchProyek = async () => {
      try {
        const { data, error } = await supabase
          .from('proyek')
          .select('*')
          .order('urutan', { ascending: true });

        if (error) {
          console.error("Error fetching proyek:", error);
          return;
        }

        setProyek(data || []);
      } catch (error) {
        console.error("Error fetching proyek:", error);
      }
    };

    fetchProyek();

    // Listen for real-time changes
    const channel = supabase
      .channel('proyek_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'proyek' },
        () => {
          fetchProyek();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return proyek;
}