import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: any[];
  sort_order: number;
  is_active: boolean;
}

export function useServicesContent(): Service[] {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error("Error fetching services:", error);
          return;
        }

        setServices(data || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();

    // Listen for real-time changes
    const channel = supabase
      .channel('services_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'services' },
        () => {
          fetchServices();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return services;
}