import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function creerClientPublic() {
  if (!url || !cle) {
    return null;
  }
  return createClient(url, cle);
}