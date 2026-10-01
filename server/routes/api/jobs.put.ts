import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { supabase } from "@/server/utils/supabase";

export default defineHandler(async (event) => {
  const { id, ...body } = await readBody(event);
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "ID job position diperlukan"
    });
  }

  const { data, error } = await supabase
    .from('job_positions')
    .update(body)
    .eq('id', id)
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