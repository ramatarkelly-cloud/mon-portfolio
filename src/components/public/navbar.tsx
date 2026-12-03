
"use client";

import { useState } from "react";
import Link from "next/link";

const liens = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Expertise" },
  { href: "#experiences", label: "Expériences" },
  { href: "#projets", label: "Réalisations" },
  { href: "#formation", label: "Formation" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#113596]/10 bg-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="font-heading text-xl font-bold text-[#113596]">
          ART KELLY
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="text-sm font-medium text-[#0B1530] underline-offset-8 hover:text-[#113596] hover:underline"
                >
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 items-center rounded-lg border-2 border-[#113596] px-4 font-medium text-[#113596] hover:bg-[#F4F6FB] md:hidden"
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
          className="border-t border-[#113596]/10 bg-white md:hidden"
        >
          <ul className="mx-auto flex max-w-[1200px] flex-col px-4 py-2">
            {liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="block py-4 text-base font-medium text-[#0B1530] hover:text-[#113596]"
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
