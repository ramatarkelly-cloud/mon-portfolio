
import { creerClientPublic } from "@/lib/supabase";

type Formation = {
  id: number;
  poste: string;
  organisation: string;
  description: string | null;
  date_debut: string | null;
  date_fin: string | null;
  en_cours: boolean;
  ordre: number;
};

function afficherPeriode(formation: Formation) {
  const debut = formation.date_debut
    ? formation.date_debut.slice(0, 4)
    : null;

  const fin = formation.date_fin
    ? formation.date_fin.slice(0, 4)
    : null;

  if (formation.en_cours) {
    return debut ? `${debut} – En cours` : "En cours";
  }

  if (debut && fin && debut !== fin) {
    return `${debut} – ${fin}`;
  }

  return debut || fin || "";
}

export async function Education() {
  const client = creerClientPublic();

  let formations: Formation[] = [];

  if (client) {
    const { data, error } = await client
      .from("experiences")
      .select(
        "id, poste, organisation, description, date_debut, date_fin, en_cours, ordre"
      )
      .eq("type", "formation")
      .eq("visible", true)
      .order("ordre", { ascending: true });

    if (error) {
      console.error("Erreur lors du chargement des formations :", error);
    } else {
      formations = (data ?? []) as Formation[];
    }
  }

  return (
    <section id="formation" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Parcours académique
          </p>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#113596] md:text-4xl">
            Formation & certifications
          </h2>

          <p className="leading-7 text-[#5B6477]">
            Un parcours qui associe formation universitaire, marketing digital
            et développement de compétences numériques.
          </p>
        </div>

        {formations.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {formations.map((formation) => (
              <article
                key={formation.id}
                className="rounded-2xl border border-[#113596]/10 bg-white p-7 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#F76706]">
                    {afficherPeriode(formation)}
                  </span>

                  {formation.en_cours && (
                    <span className="rounded-full bg-[#F4F6FB] px-3 py-1 text-xs font-medium text-[#113596]">
                      En cours
                    </span>
                  )}
                </div>

                <h3 className="mb-2 text-xl font-semibold text-[#113596]">
                  {formation.poste}
                </h3>

                <p className="mb-4 font-medium text-[#0B1530]">
                  {formation.organisation}
                </p>

                {formation.description && (
                  <p className="leading-7 text-[#5B6477]">
                    {formation.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="leading-7 text-[#5B6477]">
            Les informations de formation ne sont pas disponibles pour le moment.
          </p>
        )}
      </div>
    </section>
  );
}
