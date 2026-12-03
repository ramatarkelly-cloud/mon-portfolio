
import Image from "next/image";

const realisations = [
  {
    image: "/realisations/affiche-1p.png",
    alt: "Création graphique événementielle",
  },
  {
    image: "/realisations/affiche-2p.png",
    alt: "Création graphique publicitaire",
  },
  {
    image: "/realisations/affiche-3p.png",
    alt: "Création graphique publicitaire",
  },
  {
    image: "/realisations/mockup-brochure.jpg",
    alt: "Création de brochure",
  },
  {
    image: "/realisations/rollup-banner.jpg",
    alt: "Création de roll-up",
  },
];

export function Projects() {
  return (
    <section id="projets" className="bg-[#F4F6FB] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {realisations.map((item) => (
            <div
              key={item.image}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
