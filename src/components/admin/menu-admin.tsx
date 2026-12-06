
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  UserRound,
  FileText,
  BriefcaseBusiness,
  GraduationCap,
  Palette,
  Search,
  MessageSquare,
  ExternalLink,
  Menu,
  X,
  Award,
  Share2,
  LogOut,
  BookOpen,
  Settings,
} from "lucide-react";

import { deconnecterAdmin } from "@/app/admin/actions";

const rubriques = [
  {
    titre: "GÉNÉRAL",
    liens: [
      {
        nom: "Vue d'ensemble",
        href: "/ramatakelly",
        icone: LayoutDashboard,
      },
    ],
  },
  {
    titre: "CONTENU",
    liens: [
      { nom: "Profil et À propos", href: "/ramatakelly/profil", icone: UserRound },
      { nom: "Compétences", href: "/ramatakelly/competences", icone: FileText },
      { nom: "Projets", href: "/ramatakelly/projets", icone: BriefcaseBusiness },
      {
        nom: "Expériences et formations",
        href: "/ramatakelly/experiences",
        icone: GraduationCap,
      },
      {
        nom: "Certifications",
        href: "/ramatakelly/certifications",
        icone: Award,
      },
      {
        nom: "Cours & ressources",
        href: "/ramatakelly/ressources",
        icone: BookOpen,
      },
    ],
  },
  {
    titre: "COMMUNICATION",
    liens: [
      { nom: "Réseaux sociaux", href: "/ramatakelly/reseaux", icone: Share2 },
      {
        nom: "Messages reçus",
        href: "/ramatakelly/messages",
        icone: MessageSquare,
      },
    ],
  },
  {
    titre: "PERSONNALISATION",
    liens: [
      { nom: "Apparence", href: "/ramatakelly/apparence", icone: Palette },
      {
        nom: "Référencement SEO",
        href: "/ramatakelly/seo",
        icone: Search,
      },
      {
        nom: "Paramètres du compte",
        href: "/ramatakelly/parametres",
        icone: Settings,
      },
    ],
  },
];

export function MenuAdmin() {
  const chemin = usePathname();
  const [menuOuvert, setMenuOuvert] = useState(false);

  function lienActif(href: string) {
    if (href === "/ramatakelly") return chemin === "/ramatakelly";
    return chemin === href || chemin.startsWith(`${href}/`);
  }

  function Navigation() {
    return (
      <>
        <nav
          aria-label="Navigation de l'administration"
          className="flex-1 space-y-7 overflow-y-auto px-4 py-6"
        >
          {rubriques.map((rubrique) => (
            <div key={rubrique.titre}>
              <h2 className="mb-3 px-3 text-xs font-semibold tracking-wider text-muted-foreground">
                {rubrique.titre}
              </h2>

              <ul className="space-y-1">
                {rubrique.liens.map((lien) => {
                  const actif = lienActif(lien.href);
                  const Icone = lien.icone;

                  return (
                    <li key={lien.href}>
                      <Link
                        href={lien.href}
                        aria-current={actif ? "page" : undefined}
                        onClick={() => setMenuOuvert(false)}
                        className={`flex min-h-12 items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          actif
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <Icone size={18} aria-hidden="true" />
                        <span>{lien.nom}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-2 border-t border-border p-4">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOuvert(false)}
            className="flex min-h-12 items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-primary hover:bg-muted"
          >
            <ExternalLink size={18} aria-hidden="true" />
            Voir le portfolio
          </Link>

          <form action={deconnecterAdmin}>
            <button
              type="submit"
              className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-destructive hover:bg-muted"
            >
              <LogOut size={18} aria-hidden="true" />
              Se déconnecter
            </button>
          </form>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="border-b border-border bg-card px-4 py-4 md:hidden">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold tracking-widest text-primary">
              ART <span className="text-foreground">KELLY</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Administration du portfolio
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMenuOuvert(!menuOuvert)}
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOuvert}
            aria-controls="navigation-mobile-admin"
            className="flex size-11 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted"
          >
            {menuOuvert ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOuvert && (
        <div className="fixed inset-0 z-50 bg-foreground/40 md:hidden">
          <aside
            id="navigation-mobile-admin"
            className="relative z-10 flex h-full w-[min(20rem,85vw)] flex-col overflow-hidden bg-card shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-6">
              <div>
                <p className="font-bold tracking-widest text-primary">
                  ART <span className="text-foreground">KELLY</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Administration du portfolio
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMenuOuvert(false)}
                aria-label="Fermer le menu"
                className="flex size-10 items-center justify-center rounded-lg hover:bg-muted"
              >
                <X size={20} />
              </button>
            </div>

            <Navigation />
          </aside>

          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMenuOuvert(false)}
            className="absolute inset-0 size-full cursor-default"
          />
        </div>
      )}

      <aside className="hidden min-h-screen w-72 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="border-b border-border px-6 py-8">
          <p className="font-bold tracking-widest text-primary">
            ART <span className="text-foreground">KELLY</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Administration du portfolio
          </p>
        </div>

        <Navigation />
      </aside>
    </>
  );
}
