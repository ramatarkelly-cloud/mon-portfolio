
import Image from "next/image";

type HeroProps = {
  nom: string;
  titre: string;
  accroche: string;
  statut_professionnel: string | null;
  photo_url: string | null;
  cv_url: string | null;
};

export function Hero({
  nom,
  titre,
  accroche,
  statut_professionnel,
  photo_url,
  cv_url,
}: HeroProps) {
  return (
    <section
      id="accueil"
      className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24"
    >
      <div>
        <p className="mb-4 text-base font-medium text-[#5B6477]">
          ART KELLY
        </p>

        {statut_professionnel && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#113596]/20 bg-[#F4F6FB] px-4 py-2 text-sm font-semibold text-[#113596]">
            <span
              className="h-2 w-2 rounded-full bg-[#F76706]"
              aria-hidden="true"
            />
            {statut_professionnel}
          </span>
        )}

        <h1 className="font-[Montserrat] text-4xl font-bold text-[#113596] md:text-5xl">
          {nom}
        </h1>

        <p className="mt-4 font-[Montserrat] text-xl font-semibold text-[#113596]">
          {titre}
        </p>

        <div
          className="my-6 h-2 w-16 rounded-full bg-[#F76706]"
          aria-hidden="true"
        />

        <p className="max-w-[70ch] text-base leading-8 text-[#0B1530]">
          {accroche}
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <a
            href="#projets"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-[#113596] px-6 font-medium text-white transition-colors hover:bg-[#0B2875]"
          >
            Voir mes projets
          </a>

          {cv_url && (
            <a
              href={cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F76706] px-6 font-medium text-white transition-colors hover:bg-[#D95400]"
            >
              Télécharger mon CV
            </a>
          )}

          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#113596] px-6 font-medium text-[#113596] transition-colors hover:bg-[#F4F6FB]"
          >
            Me contacter
          </a>
        </div>
      </div>

      <div className="mx-auto flex aspect-[4/5] w-full max-w-sm items-center justify-center overflow-hidden rounded-xl bg-[#F4F6FB]">
        {photo_url ? (
          <Image
            src={photo_url}
            alt={`Portrait de ${nom}`}
            width={600}
            height={750}
            unoptimized
            className="h-full w-full object-cover"
            priority
          />
        ) : (
          <span className="font-[Montserrat] text-5xl font-bold text-[#113596]">
            RK
          </span>
        )}
      </div>
    </section>
  );
}
