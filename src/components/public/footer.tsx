
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0B1530] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-10 md:px-8 md:py-12">

        {/* Partie principale */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* Identité ART KELLY */}
          <div className="flex max-w-md flex-col gap-4">
            <Link
              href="/"
              aria-label="ART KELLY - Accueil"
              className="inline-flex w-fit rounded-lg bg-white px-3 py-2"
            >
              <Image
                src="/logo-art-kelly.png"
                alt="ART KELLY"
                width={120}
                height={45}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <div>
              <h2 className="text-lg font-semibold tracking-wide">
                ART KELLY
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Marketing, communication et développement commercial.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation de pied de page">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
              Navigation
            </p>

            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <Link
                  href="#accueil"
                  className="text-sm text-white/85 transition-colors hover:text-[#F76706]"
                >
                  Accueil
                </Link>
              </li>

              <li>
                <Link
                  href="#contact"
                  className="text-sm text-white/85 transition-colors hover:text-[#F76706]"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  href="#accueil"
                  className="text-sm text-white/85 transition-colors hover:text-[#F76706]"
                >
                  Haut de page
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Séparation et copyright */}
        <div className="mt-9 border-t border-white/15 pt-6">
          <p className="text-center text-xs text-white/60 md:text-left md:text-sm">
            © 2026 Ramata Kelly (ART KELLY). Tous droits réservés.
          </p>
        </div>

      </div>
    </footer>
  );
}
