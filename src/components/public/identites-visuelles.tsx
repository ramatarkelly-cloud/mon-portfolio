
export function IdentitesVisuelles() {
    const identites = [
      {
        nom: "ART KELLY",
        categorie: "Identité personnelle",
        description:
          "Un univers visuel professionnel autour du marketing, de la communication et du digital.",
        numero: "01",
      },
      {
        nom: "MUNA",
        categorie: "Identité commerciale",
        description:
          "Un univers de marque chaleureux, dédié aux produits et aux essentiels de la famille.",
        numero: "02",
      },
    ];
  
    return (
      <section
        id="identites-visuelles"
        className="bg-white px-6 py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
              Univers de marque
            </p>
  
            <h2 className="text-3xl font-bold text-[#0B1530] md:text-4xl">
              Identités visuelles & applications de marque
            </h2>
  
            <p className="mt-4 text-base leading-7 text-[#5B6477]">
              Découvrez deux univers de marque et leurs propositions
              de déclinaison sur différents supports de communication.
            </p>
          </div>
  
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {identites.map((identite) => (
              <article
                key={identite.numero}
                className="overflow-hidden rounded-2xl border border-[#E5EAF3] bg-[#F4F6FB]"
              >
                <div className="flex aspect-[16/10] items-center justify-center p-6">
                  <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-[#F76706]">
                      Visuel à intégrer
                    </p>
                    <p className="mt-3 text-xl font-bold text-[#113596]">
                      {identite.nom}
                    </p>
                    <p className="mt-2 text-sm text-[#5B6477]">
                      La planche d’applications sera ajoutée ici.
                    </p>
                  </div>
                </div>
  
                <div className="border-t border-[#E5EAF3] bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F76706]">
                    {identite.categorie}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#0B1530]">
                    {identite.nom}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5B6477]">
                    {identite.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
  
          <p className="mt-8 text-center text-xs text-[#5B6477]">
            Concepts de mise en application des identités visuelles.
          </p>
        </div>
      </section>
    );
  }
  