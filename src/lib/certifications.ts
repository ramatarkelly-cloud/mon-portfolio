
import { creerClientPublic } from "@/lib/supabase";

export type Certification = {
  id: string;
  nom: string;
  organisme: string;
  description: string | null;
  date_obtention: string | null;
  fichier_url: string | null;
  lien_verification: string | null;
};

export async function lireCertifications(): Promise<Certification[]> {
  const client = creerClientPublic();

  if (!client) {
    console.error("Supabase : client non disponible");
    return [];
  }

  const { data, error } = await client
    .from("certifications")
    .select(
      "id, nom, organisme, description, date_obtention, fichier_url, lien_verification"
    )
    .eq("visible", true)
    .order("ordre", { ascending: true });

  if (error) {
    console.error(
      "Erreur de lecture des certifications :",
      error.message
    );
    return [];
  }

  return data ?? [];
}
