
import Image from "next/image";

const realisations = [
  {
    image: "/realisations/affiche-1p.png",
    alt: "Visuel événementiel pour un anniversaire",
    format: "poster",
  },
  {
    image: "/realisations/affiche-3p.png",
    alt: "Campagne publicitaire pour une boisson",
    format: "poster",
  },
  {
    image: "/realisations/mockup-brochure.jpg",
    alt: "Brochure de présentation Les Jardins Verts",
    format: "standard",
  },
  {
    image: "/realisations/rollup-banner.jpg",
    alt: "Support publicitaire roll-up",
    format: "standard",
  },
];

export function Projects() {
  return (
    <section id="projets" className="bg-[#F4F6FB] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Portfolio créatif
          </p>

          <h2 className="text-3xl font-bold text-[#0B1530] md:text-4xl">
            Réalisations
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#5B6477]">
            Une sélection de créations graphiques et de supports de
            communication réalisés avec différents outils numériques.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {realisations.map((item) => (
            <div
              key={item.image}
              className="group overflow-hidden rounded-2xl bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-lg lg:col-span-3"
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-[#F4F6FB] ${
                  item.format === "poster"
                    ? "aspect-[16/9]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
