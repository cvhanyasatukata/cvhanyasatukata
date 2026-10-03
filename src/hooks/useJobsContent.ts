import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface JobPosition {
  id: string;
  slug: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: any[];
  available: boolean;
  sort_order: number;
  is_active: boolean;
}

export function useJobsContent(): JobPosition[] {
  const [jobs, setJobs] = useState<JobPosition[]>([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data, error } = await supabase
          .from('job_positions')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error("Error fetching jobs:", error);
          return;
        }

        setJobs(data || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();

    // Listen for real-time changes
    const channel = supabase
      .channel('jobs_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'job_positions' },
        () => {
          fetchJobs();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return jobs;
}