
"use client";

import { useState } from "react";
import {
  ChartNoAxesCombined,
  Megaphone,
  Workflow,
  ArrowUpRight,
  X,
} from "lucide-react";

const poles = [
  {
    numero: "01",
    titre: "Marketing & stratégie",
    description:
      "Définir les orientations et accompagner le développement des activités.",
    icon: ChartNoAxesCombined,
    competences: [
      "Stratégie marketing",
      "Marketing digital",
      "Analyse des performances",
      "Veille concurrentielle",
      "Développement commercial",
    ],
  },
  {
    numero: "02",
    titre: "Communication & création",
    description:
      "Imaginer des contenus et valoriser les marques à travers une communication cohérente.",
    icon: Megaphone,
    competences: [
      "Communication digitale",
      "Community management",
      "Création de contenu",
      "Identité visuelle",
      "Design graphique",
      "Maquettage Figma",
      "Montage vidéo",
      "Rédaction web",
    ],
  },
  {
    numero: "03",
    titre: "Gestion de projets digitaux",
    description:
      "Organiser, coordonner et suivre la réalisation de projets numériques.",
    icon: Workflow,
    competences: [
      "Gestion de projet Agile",
      "Organisation et planification",
      "Coordination d'équipe",
      "Suivi des livrables",
      "WordPress",
    ],
  },
];

export function Skills() {
  const [poleActif, setPoleActif] = useState<string | null>(null);

  const poleSelectionne = poles.find(
    (pole) => pole.numero === poleActif
  );

  return (
    <section
      id="competences"
      className="px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Introduction */}
        <div className="max-w-2xl">
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-secondary">
            Mon savoir-faire
          </p>

          <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl">
            Mes domaines d'expertise
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            Trois domaines complémentaires au service des projets,
            des marques et de leur développement numérique.
          </p>
        </div>

        {/* Les trois pôles */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {poles.map((pole) => {
            const Icon = pole.icon;

            return (
              <article
                key={pole.numero}
                className="group flex min-h-[300px] flex-col rounded-2xl bg-[#113596] p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-white/60">
                    {pole.numero}
                  </span>

                  <Icon className="h-14 w-14 text-white transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16" />
                </div>

                <div className="mt-8 flex-1">
                  <h3 className="font-heading text-xl font-bold leading-snug md:text-2xl">
                    {pole.titre}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/80">
                    {pole.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPoleActif(pole.numero)}
                  className="mt-7 flex items-center gap-2 self-start border-b border-[#F76706] pb-1 text-sm font-semibold text-white transition-colors hover:text-[#F76706]"
                >
                  Découvrir
                  <ArrowUpRight className="h-4 w-4 text-[#F76706]" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Détails du pôle sélectionné */}
        {poleSelectionne && (
          <div className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
                  Pôle {poleSelectionne.numero}
                </p>

                <h3 className="mt-2 font-heading text-xl font-bold text-primary md:text-2xl">
                  {poleSelectionne.titre}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPoleActif(null)}
                aria-label="Fermer les détails"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {poleSelectionne.competences.map((competence) => (
                <span
                  key={competence}
                  className="rounded-full bg-muted px-4 py-2 text-sm text-foreground"
                >
                  {competence}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
