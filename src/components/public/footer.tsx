
export function Footer() {
  return (
    <footer className="bg-[#0B1530] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="text-sm text-white/80">
          © 2026 Ramata Kelly (ART KELLY). Tous droits réservés.
        </p>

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
