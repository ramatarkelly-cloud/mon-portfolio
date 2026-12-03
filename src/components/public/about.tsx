
import { Target, Lightbulb, TrendingUp } from "lucide-react";

const valeurs = [
  {
    icon: Target,
    titre: "Stratégie",
    description:
      "Comprendre les besoins et définir les bonnes orientations.",
  },
  {
    icon: Lightbulb,
    titre: "Créativité",
    description:
      "Imaginer des idées et concevoir des solutions adaptées.",
  },
  {
    icon: TrendingUp,
    titre: "Développement",
    description:
      "Transformer les idées en actions et projets concrets.",
  },
];

export function About() {
  return (
    <section
      id="apropos"
      className="bg-muted/40 px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Introduction */}
        <div className="max-w-3xl">
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-secondary">
            À propos
          </p>

          <h2 className="font-heading text-3xl font-bold leading-tight text-primary md:text-4xl">
            J'aime imaginer, construire et donner vie aux idées.
          </h2>

          <p className="mt-7 text-base leading-8 text-foreground md:text-lg">
            Mon parcours m'a permis de développer une vision commerciale
            et stratégique des entreprises.
            Aujourd'hui, je mets cette expérience au service de projets
            qui associent marketing, communication et numérique,
            de la réflexion à la réalisation.
          </p>
        </div>

        {/* Les trois piliers */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-3">
          {valeurs.map((valeur) => {
            const Icon = valeur.icon;

            return (
              <div
                key={valeur.titre}
                className="rounded-2xl border border-border bg-background p-7 transition-shadow hover:shadow-md"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="font-heading text-xl font-semibold text-primary">
                  {valeur.titre}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {valeur.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
