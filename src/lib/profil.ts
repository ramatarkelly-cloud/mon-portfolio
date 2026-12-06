
import { creerClientPublic } from "@/lib/supabase";

export type Profil = {
  nom: string;
  titre: string;
  accroche: string;
  statut_professionnel: string | null;
  photo_url: string | null;
  cv_url: string | null;
};

const profilParDefaut: Profil = {
  nom: "Ramata Kelly",
  titre:
    "Référente digitale | Marketing, communication & développement commercial",
  accroche:
    "J'accompagne les marques dans leur stratégie marketing, leur communication et leur développement digital.",
  statut_professionnel: null,
  photo_url: null,
  cv_url: null,
};

export async function lireProfil(): Promise<Profil> {
  const client = creerClientPublic();

  if (!client) {
    console.error("Supabase : client non disponible");
    return profilParDefaut;
  }

  const { data, error } = await client
    .from("profil")
    .select(
      "nom, titre, accroche, statut_professionnel, photo_url, cv_url"
    )
    .eq("id", 1)
    .single();

  if (error || !data) {
    console.error(
      "Erreur de lecture du profil Supabase :",
      error?.message
    );
    return profilParDefaut;
  }

  return {
    nom: data.nom,
    titre: data.titre,
    accroche: data.accroche,
    statut_professionnel: data.statut_professionnel,
    photo_url: data.photo_url,
    cv_url: data.cv_url,
  };
}
