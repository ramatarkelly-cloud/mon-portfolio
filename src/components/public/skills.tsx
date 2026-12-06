
import { creerClientServeur } from "@/lib/supabase-server";
import { SkillsInteraction } from "./skills-interaction";

type Competence = {
  id: number;
  nom: string;
  categorie: string;
  niveau: string | null;
  description: string | null;
  ordre: number;
};

const poles = [
  {
    numero: "01",
    titre: "Marketing & stratégie",
    description:
      "Définir les orientations et accompagner le développement des activités.",
    icon: "marketing",
  },
  {
    numero: "02",
    titre: "Communication & création",
    description:
      "Imaginer des contenus et valoriser les marques à travers une communication cohérente.",
    icon: "communication",
    },
  {
    numero: "03",
    titre: "Gestion de projets digitaux",
    description:
      "Organiser, coordonner et suivre la réalisation de projets numériques.",
    icon: "projets",
  },
] as const;

function determinerPole(competence: Competence): string {
  const categorie = competence.categorie.toLowerCase();
  const nom = competence.nom.toLowerCase();

  if (categorie.includes("marketing")) return "01";

  if (
    categorie.includes("communication") ||
    categorie.includes("design graphique")
  ) {
    return "02";
  }

  if (categorie.includes("gestion de projets")) return "03";

  if (categorie.includes("outils numériques")) {
    const outilsCreatifs = [
      "canva",
      "figma",
      "suite adobe",
      "montage vidéo",
      "montage video",
      "design",
      "graphique",
    ];

    return outilsCreatifs.some((outil) => nom.includes(outil))
      ? "02"
      : "03";
  }

  return "03";
}

export async function Skills() {
  const supabase = await creerClientServeur();

  const { data, error } = await supabase
    .from("competences")
    .select("id, nom, categorie, niveau, description, ordre")
    .eq("visible", true)
    .order("ordre", { ascending: true });

  if (error) {
    console.error("Erreur de chargement des compétences :", error.message);
  }

  const competences = (data ?? []) as Competence[];

  const polesAvecCompetences = poles.map((pole) => ({
    ...pole,
    competences: competences.filter(
      (competence) => determinerPole(competence) === pole.numero
    ),
  }));

  return <SkillsInteraction poles={polesAvecCompetences} />;
}
