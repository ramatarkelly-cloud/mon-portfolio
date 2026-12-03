
import { redirect } from "next/navigation";
import { creerClientServeur } from "@/lib/supabase-server";
import {
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  MessageSquare,
} from "lucide-react";

const indicateurs = [
  {
    titre: "Profil professionnel",
    description: "Gérer tes informations et ta présentation",
    icone: UserRound,
    href: "/admin/profil",
  },
  {
    titre: "Projets",
    description: "Gérer tes réalisations et études de cas",
    icone: BriefcaseBusiness,
    href: "/admin/projets",
  },
  {
    titre: "Expériences et formations",
    description: "Mettre à jour ton parcours",
    icone: GraduationCap,
    href: "/admin/experiences",
  },
  {
    titre: "Messages reçus",
    description: "Consulter les demandes de contact",
    icone: MessageSquare,
    href: "/admin/messages",
  },
];

export default async function AdminPage() {
  const supabase = await creerClientServeur();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminId = process.env.ADMIN_USER_ID;

  if (!user || !adminId || user.id !== adminId) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            ART KELLY
          </p>

          <h1 className="mt-3 text-3xl font-bold text-foreground">
            Tableau de bord
          </h1>

          <p className="mt-2 text-muted-foreground">
            Bienvenue dans ton espace de gestion du portfolio.
          </p>
        </header>

        <section className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Bonjour, Ramata !
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Tu es connectée à ton espace administrateur. Tu pourras gérer
            progressivement l'ensemble du contenu de ton portfolio depuis
            cet espace.
          </p>

          <p className="mt-4 text-sm text-muted-foreground">
            Compte connecté :{" "}
            <span className="font-medium text-foreground">{user.email}</span>
          </p>
        </section>

        <section aria-labelledby="modules-title">
          <div className="mb-5">
            <h2
              id="modules-title"
              className="text-xl font-semibold text-foreground"
            >
              Gestion du portfolio
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Les principaux espaces de gestion de ton site.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {indicateurs.map((indicateur) => {
              const Icone = indicateur.icone;

              return (
                <a
                  key={indicateur.href}
                  href={indicateur.href}
                  className="block rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary hover:shadow-md"
                >
                  <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icone size={22} aria-hidden="true" />
                  </div>

                  <h3 className="text-base font-semibold text-foreground">
                    {indicateur.titre}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {indicateur.description}
                  </p>
                </a>
              );
            })}
          </div>
        </section>

        <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          © 2026 Ramata Kelly — ART KELLY
        </footer>
      </div>
    </div>
  );
}
