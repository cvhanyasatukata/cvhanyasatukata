import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface Pajak {
  id: string;
  title: string;
  category: string;
  tax_type: string;
  period: string;
  amount: number;
  status: string;
  document_number: string;
  description: string;
  content: string;
  file_url: string;
  published: boolean;
  sort_order: number;
  is_active: boolean;
}

export function usePajakContent(): Pajak[] {
  const [pajak, setPajak] = useState<Pajak[]>([]);

  useEffect(() => {
    const fetchPajak = async () => {
      try {
        const { data, error } = await supabase
          .from('pajak')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error("Error fetching pajak:", error);
          return;
        }

        setPajak(data || []);
      } catch (error) {
        console.error("Error fetching pajak:", error);
      }
    };

    fetchPajak();

    // Listen for real-time changes
    const channel = supabase
      .channel('pajak_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'pajak' },
        () => {
          fetchPajak();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return pajak;
}