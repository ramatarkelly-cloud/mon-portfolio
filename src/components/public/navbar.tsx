"use client";

import { useState } from "react";
import Link from "next/link";

const liens = [
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="font-heading text-xl font-bold text-primary">
          ART KELLY
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="text-base font-medium text-foreground decoration-secondary decoration-2 underline-offset-8 hover:text-primary hover:underline"
                >
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-12 items-center rounded-lg border-2 border-primary px-4 font-medium text-primary hover:bg-muted md:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? "Fermer" : "Menu"}
        </button>
      </div>

      {ouvert && (
        <nav
          id="menu-mobile"
          aria-label="Menu mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <ul className="mx-auto flex max-w-[1200px] flex-col px-4 py-2">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="block py-4 text-base font-medium text-foreground"
                  onClick={() => setOuvert(false)}
                >
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}