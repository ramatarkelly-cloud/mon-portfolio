
const experiences = [
  {
    periode: "Novembre 2024 – Mars 2026",
    poste: "Assistante Marketing & Commerciale",
    entreprise: "Agro-Process",
    description:
      "Participation aux actions marketing et commerciales dans le secteur des équipements et machines industrielles.",
  },
  {
    periode: "Décembre 2023 – Septembre 2024",
    poste: "Commerciale",
    entreprise: "Bambinerie Services",
    description:
      "Contribution au développement de la relation client et à l'accompagnement des activités commerciales.",
  },
  {
    periode: "Mars 2022 – Novembre 2023",
    poste: "Commerciale",
    entreprise: "SEIS SARL",
    description:
      "Participation à la prospection, au développement commercial et au suivi du portefeuille clients.",
  },
  {
    periode: "Août 2021 – Mars 2022",
    poste: "Conseillère clientèle",
    entreprise: "Way2Call",
    description:
      "Accompagnement des clients à distance, écoute des besoins et conseil sur les services proposés.",
  },
];

export function Experiences() {
  return (
    <section
      id="experiences"
      className="bg-[#F4F6FB] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Introduction */}
        <div className="mb-12 max-w-2xl md:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Mon parcours
          </p>

          <h2 className="mb-5 font-[Montserrat] text-3xl font-bold text-[#113596] md:text-4xl">
            Des expériences qui construisent mon expertise.
          </h2>

          <p className="leading-8 text-[#5B6477]">
            Un parcours professionnel entre relation client,
            développement commercial et marketing.
          </p>
        </div>

        {/* Cartes des expériences */}
        <div className="grid gap-6 sm:grid-cols-2 md:gap-8">
          {experiences.map((experience) => (
            <article
              key={experience.entreprise}
              className="group rounded-2xl border border-[#E3E8F2] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-9"
            >
              {/* Accent graphique */}
              <div className="mb-7 h-1 w-10 rounded-full bg-[#F76706] transition-all duration-300 group-hover:w-16" />

              {/* Période */}
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#5B6477]">
                {experience.periode}
              </p>

              {/* Poste */}
              <h3 className="font-[Montserrat] text-xl font-bold leading-snug text-[#0B1530] md:text-2xl">
                {experience.poste}
              </h3>

              {/* Entreprise */}
              <p className="mt-3 font-semibold text-[#113596]">
                {experience.entreprise}
              </p>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-[#5B6477]">
                {experience.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
