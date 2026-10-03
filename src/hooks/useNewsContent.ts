import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface News {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  published: boolean;
  sort_order: number;
  is_active: boolean;
}

export function useNewsContent(): News[] {
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) {
          console.error("Error fetching news:", error);
          return;
        }

        setNews(data || []);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();

    // Listen for real-time changes
    const channel = supabase
      .channel('news_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'news' },
        () => {
          fetchNews();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return news;
}