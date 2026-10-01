import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { supabase } from "@/server/utils/supabase";

export default defineHandler(async (event) => {
  const body = await readBody(event);
  
  const { data, error } = await supabase
    .from('job_positions')
    .insert(body)
    .select()
    .single();

  if (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error.message
    });
  }

  return data;
});