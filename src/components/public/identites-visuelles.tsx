
import Image from "next/image";

const identites = [
  {
    image: "/logo-art-kelly.png",
    alt: "Logo ART KELLY",
  },
  {
    image: "/logo-muna.png",
    alt: "Logo MUNA",
  },
];

export function IdentitesVisuelles() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 sm:grid-cols-2">
        {identites.map((item) => (
          <div
            key={item.image}
            className="relative flex aspect-[5/3] items-center justify-center"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-contain p-8"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
