import { defineHandler } from "nitro";
import { createError } from "nitro/h3";
import { supabase } from "@/server/utils/supabase";

export default defineHandler(async (event) => {
  const { data, error } = await supabase
    .from('job_positions')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message
    });
  }

  return data;
});