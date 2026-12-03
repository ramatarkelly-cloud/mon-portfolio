
const realisations = [
  {
    numero: "01",
    titre: "Création d’affiches publicitaires",
    categorie: "Design graphique",
    outil: "Adobe Photoshop",
    description:
      "Conception de supports visuels publicitaires pour mettre en valeur un message, un produit ou un service.",
    type: "Création graphique",
  },
  {
    numero: "02",
    titre: "Reproduction de supports de communication",
    categorie: "Design graphique",
    outil: "Adobe Illustrator",
    description:
      "Reproduction et adaptation de supports de communication en travaillant la composition, les formes, les couleurs et la mise en page.",
    type: "Création graphique",
  },
];

const etudesDeCas = [
  {
    numero: "01",
    titre: "Hate Me If You Want – I Don’t Care",
    projet: "Official Lyric Video — Broken Tails",
    outil: "CapCut Desktop",
    description:
      "Réalisation d’un montage vidéo pédagogique à partir d’un morceau musical : sélection et intégration de séquences, effets, transitions, traitement graphique, sous-titres en français, titre d’ouverture et signature visuelle finale.",
  },
  {
    numero: "02",
    titre: "Believer",
    projet: "Official Music Video — Imagine Dragons",
    outil: "DaVinci Resolve",
    description:
      "Réalisation d’un exercice de montage vidéo : sélection et intégration de séquences, effets et transitions, traitement graphique, sous-titres en français, titre d’ouverture et signature visuelle finale.",
  },
];

export function Projects() {
  return (
    <section id="projets" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Portfolio professionnel
          </p>
          <h2 className="mb-5 font-[Montserrat] text-3xl font-bold text-[#113596] md:text-4xl">
            Réalisations & études de cas
          </h2>
          <p className="max-w-3xl leading-8 text-[#5B6477]">
            Quelques exemples de travaux réalisés dans les domaines de la
            communication visuelle, de la création graphique et du montage
            vidéo.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="mb-7 font-[Montserrat] text-2xl font-bold text-[#0B1530]">
            Réalisations graphiques
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {realisations.map((item) => (
              <article
                key={item.numero}
                className="rounded-2xl border border-[#E3E8F2] bg-[#F4F6FB] p-7 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#F76706]">
                    {item.numero}
                  </span>
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#113596]">
                    {item.categorie}
                  </span>
                </div>

                <h4 className="mb-3 font-[Montserrat] text-xl font-bold text-[#113596]">
                  {item.titre}
                </h4>

                <p className="mb-5 leading-7 text-[#5B6477]">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold text-[#0B1530]">
                    Outil :
                  </span>
                  <span className="rounded-md bg-white px-3 py-1.5 text-[#5B6477]">
                    {item.outil}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-7 font-[Montserrat] text-2xl font-bold text-[#0B1530]">
            Études de cas vidéo
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {etudesDeCas.map((item) => (
              <article
                key={item.numero}
                className="rounded-2xl border border-[#E3E8F2] bg-white p-7 shadow-sm"
              >
                <span className="mb-5 block text-3xl font-bold text-[#F76706]">
                  {item.numero}
                </span>

                <h4 className="mb-2 font-[Montserrat] text-xl font-bold text-[#113596]">
                  {item.titre}
                </h4>

                <p className="mb-4 text-sm font-semibold text-[#0B1530]">
                  {item.projet}
                </p>

                <p className="mb-5 leading-7 text-[#5B6477]">
                  {item.description}
                </p>

                <span className="inline-block rounded-md bg-[#F4F6FB] px-3 py-2 text-sm font-medium text-[#113596]">
                  {item.outil}
                </span>
              </article>
            ))}
          </div>

          <p className="mt-8 rounded-xl border-l-4 border-[#F76706] bg-[#F4F6FB] p-5 text-sm leading-7 text-[#5B6477]">
            Note : les montages vidéo présentés sont des exercices
            pédagogiques réalisés à partir de contenus appartenant à leurs
            ayants droit. Ils sont présentés uniquement pour illustrer les
            compétences techniques en montage vidéo. Les œuvres originales
            restent la propriété de leurs détenteurs respectifs.
          </p>
        </div>
      </div>
    </section>
  );
}
