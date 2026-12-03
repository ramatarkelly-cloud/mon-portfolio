
const experiences = [
  {
    periode: "Novembre 2024 – Mars 2026",
    poste: "Assistante Marketing & Commerciale",
    entreprise: "Agro-Process",
    lieu: "Keur Massar, Sénégal",
    description:
      "Participation aux activités marketing et commerciales d'une entreprise spécialisée dans les équipements et machines industrielles.",
    missions: [
      "Contribution aux actions marketing et à la communication commerciale.",
      "Présentation des équipements et solutions aux clients.",
      "Suivi des prospects et des relations clients.",
      "Participation au développement commercial de l'entreprise.",
    ],
  },
  {
    periode: "Décembre 2023 – Septembre 2024",
    poste: "Commerciale",
    entreprise: "Bambinerie Services",
    lieu: "Sénégal",
    description:
      "Participation aux activités commerciales et au développement de la relation client.",
    missions: [
      "Présentation des produits et services.",
      "Prospection et accompagnement des clients.",
      "Suivi des demandes et des relations commerciales.",
    ],
  },
  {
    periode: "Mars 2022 – Novembre 2023",
    poste: "Commerciale",
    entreprise: "SEIS SARL",
    lieu: "Sénégal",
    description:
      "Contribution au développement commercial et à la gestion des relations avec les clients.",
    missions: [
      "Prospection et développement du portefeuille clients.",
      "Présentation et négociation des offres commerciales.",
      "Suivi des clients et fidélisation.",
      "Contribution à l'atteinte des objectifs commerciaux.",
    ],
  },
  {
    periode: "Août 2021 – Mars 2022",
    poste: "Conseillère clientèle",
    entreprise: "Way2Call",
    lieu: "Sénégal",
    description:
      "Accompagnement des clients dans le cadre d'activités de relation clientèle et de conseil.",
    missions: [
      "Accueil et accompagnement des clients à distance.",
      "Écoute et identification des besoins.",
      "Information et conseil sur les services.",
      "Gestion des demandes et amélioration de la satisfaction client.",
    ],
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="bg-[#F4F6FB] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Parcours professionnel
          </p>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#113596] md:text-4xl">
            Mes expériences professionnelles
          </h2>

          <p className="leading-7 text-[#5B6477]">
            Plus de quatre années d'expérience dans le développement
            commercial, la relation clientèle et les activités marketing.
          </p>
        </div>

        <div className="relative space-y-8 border-l-2 border-[#113596]/20 pl-6 md:pl-10">
          {experiences.map((experience, index) => (
            <article
              key={experience.entreprise}
              className="relative rounded-2xl border border-[#113596]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8"
            >
              <span className="absolute -left-[34px] top-8 h-4 w-4 rounded-full border-4 border-white bg-[#F76706] md:-left-[48px]" />

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#113596]">
                  {experience.periode}
                </span>

                <span className="text-xs text-[#5B6477]">
                  Expérience {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0B1530]">
                {experience.poste}
              </h3>

              <p className="mt-1 font-medium text-[#113596]">
                {experience.entreprise}
              </p>

              <p className="mt-1 text-sm text-[#5B6477]">
                {experience.lieu}
              </p>

              <p className="mb-5 mt-5 leading-7 text-[#5B6477]">
                {experience.description}
              </p>

              <h4 className="mb-3 text-sm font-semibold text-[#0B1530]">
                Missions principales
              </h4>

              <ul className="space-y-2">
                {experience.missions.map((mission) => (
                  <li
                    key={mission}
                    className="flex gap-3 text-sm leading-6 text-[#5B6477]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F76706]" />
                    {mission}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
