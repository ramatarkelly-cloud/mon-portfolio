
const formations = [
    {
      periode: "2026",
      titre: "Référent Digital",
      organisme: "Orange Digital Center – Sonatel Academy",
      statut: "En cours",
      description:
        "Formation axée sur le marketing digital, la communication digitale, la création de contenu, la gestion de projet Agile et les outils numériques.",
    },
    {
      periode: "2025",
      titre: "Marketing Digital",
      organisme: "FORCE-N – Mastercard Foundation",
      description:
        "Formation aux fondamentaux du marketing digital et à l'utilisation des leviers numériques.",
    },
    {
      periode: "2025",
      titre: "Digital Marketing Bootcamp",
      organisme: "GoMyCode",
      description:
        "Bootcamp consacré aux pratiques et outils du marketing digital.",
    },
    {
      periode: "2025",
      titre: "Fondations de la gestion de projet",
      organisme: "Coursera",
      description:
        "Acquisition des fondamentaux de la gestion de projet, de la planification et de l'organisation du travail.",
    },
    {
      periode: "2018 – 2021",
      titre: "Licence en Sciences juridiques et politiques",
      organisme: "Université du Sahel de Dakar",
      description:
        "Formation universitaire en sciences juridiques et politiques.",
    },
  ];
  
  export function Education() {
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
  
          <div className="grid gap-6 md:grid-cols-2">
            {formations.map((formation) => (
              <article
                key={formation.titre}
                className="rounded-2xl border border-[#113596]/10 bg-white p-7 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#F76706]">
                    {formation.periode}
                  </span>
  
                  {formation.statut && (
                    <span className="rounded-full bg-[#F4F6FB] px-3 py-1 text-xs font-medium text-[#113596]">
                      {formation.statut}
                    </span>
                  )}
                </div>
  
                <h3 className="mb-2 text-xl font-semibold text-[#113596]">
                  {formation.titre}
                </h3>
  
                <p className="mb-4 font-medium text-[#0B1530]">
                  {formation.organisme}
                </p>
  
                <p className="leading-7 text-[#5B6477]">
                  {formation.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  