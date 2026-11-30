export function Footer() {
    return (
      <footer className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-sm">
            © 2026 Ramata Kelly (ART KELLY). Tous droits réservés.
          </p>
          <nav aria-label="Pied de page">
            <ul className="flex gap-6">
              <li>
                <a href="#accueil" className="text-sm hover:text-secondary hover:underline">
                  Haut de page
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm hover:text-secondary hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    );
  }