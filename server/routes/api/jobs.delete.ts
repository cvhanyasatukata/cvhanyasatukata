import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";
import { supabase } from "@/server/utils/supabase";

export default defineHandler(async (event) => {
  const { id } = await readBody(event);
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "ID job position diperlukan"
    });
  }

  const { error } = await supabase
    .from('job_positions')
    .delete()
    .eq('id', id);

  if (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error.message
    });
  }

  return { success: true };
});