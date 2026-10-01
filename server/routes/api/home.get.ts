import { defineHandler } from "nitro";
import { createError } from "nitro/h3";
import { supabase } from "@/server/utils/supabase";

export default defineHandler(async (event) => {
  const { data, error } = await supabase
    .from('home_content')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1);

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message
    });
  }

  return data[0] || null;
});