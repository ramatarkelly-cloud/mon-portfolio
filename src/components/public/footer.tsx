
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0B1530] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">

        {/* Logo ART KELLY */}
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            aria-label="ART KELLY - Accueil"
            className="inline-flex w-fit rounded-lg bg-white px-3 py-2"
          >
            <Image
              src="/logo-art-kelly.png"
              alt="ART KELLY"
              width={160}
              height={60}
              className="h-12 w-auto object-contain"
            />
          </Link>

          <p className="text-sm text-white/80">
            © 2026 Ramata Kelly (ART KELLY). Tous droits réservés.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Pied de page">
          <ul className="flex gap-6">
            <li>
              <a
                href="#accueil"
                className="text-sm transition-colors hover:text-[#F76706] hover:underline"
              >
                Haut de page
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="text-sm transition-colors hover:text-[#F76706] hover:underline"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

      </div>
    </footer>
  );
}
