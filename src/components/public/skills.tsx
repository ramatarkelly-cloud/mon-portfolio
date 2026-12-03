
const competences = [
    {
      numero: "01",
      titre: "Marketing digital & stratégie",
      elements: ["Stratégie marketing", "Marketing digital", "Analyse des performances", "Veille concurrentielle"],
    },
    {
      numero: "02",
      titre: "Communication & contenu",
      elements: ["Communication digitale", "Community management", "Création de contenu", "Rédaction web"],
    },
    {
      numero: "03",
      titre: "Design graphique & UX/UI",
      elements: ["Identité visuelle", "Design graphique", "Maquettage Figma", "Montage vidéo"],
    },
    {
      numero: "04",
      titre: "Gestion de projet digital",
      elements: ["Gestion de projet Agile", "Organisation et planification", "Coordination d'équipe", "Suivi des livrables"],
    },
    {
      numero: "05",
      titre: "Outils numériques",
      elements: ["Canva & Adobe", "Figma", "WordPress", "Trello & Notion", "Zoho CRM", "Google Analytics 4"],
    },
  ];
  
  export function Skills() {
    return (
      <section id="competences" className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-secondary">
            Mon savoir-faire
          </p>
  
          <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl">
            Mes compétences
          </h2>
  
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Des compétences complémentaires pour concevoir, communiquer et
            accompagner des projets dans leur développement digital.
          </p>
  
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {competences.map((competence) => (
              <article
                key={competence.numero}
                className="rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-secondary">
                  {competence.numero}
                </span>
  
                <h3 className="mt-4 font-heading text-xl font-semibold text-primary">
                  {competence.titre}
                </h3>
  
                <ul className="mt-5 space-y-3">
                  {competence.elements.map((element) => (
                    <li key={element} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="h-2 w-2 rounded-full bg-secondary" />
                      {element}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  