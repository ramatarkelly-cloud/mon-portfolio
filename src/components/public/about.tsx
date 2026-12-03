
export function About() {
  return (
    <section id="apropos" className="bg-muted/40 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-secondary">
          À propos
        </p>

        <h2 className="max-w-2xl font-heading text-3xl font-bold text-primary md:text-4xl">
          J'aime imaginer, construire et donner vie aux idées.
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-lg leading-relaxed text-foreground">
              Mon parcours m'a permis de développer une vision à la fois
              commerciale et stratégique des entreprises : comprendre leurs
              besoins, valoriser leurs offres, communiquer efficacement et
              contribuer à leur développement.
            </p>

            <p className="mt-5 leading-relaxed text-muted-foreground">
              Aujourd'hui, je mets cette expérience au service de projets qui
              associent marketing, communication et numérique. De la réflexion
              stratégique à la création de supports visuels, en passant par la
              conception de contenus et la gestion de projets digitaux, j'aime
              explorer les possibilités et concrétiser les idées.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div className="border-l-4 border-secondary pl-5">
              <h3 className="font-heading text-lg font-semibold text-primary">
                Ma démarche
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Comprendre les enjeux, explorer les possibilités et transformer
                les idées en réalisations concrètes.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-5">
              <h3 className="font-heading text-lg font-semibold text-primary">
                ART KELLY, mon univers professionnel
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Mon espace d'expression professionnelle, où je rassemble mes
                créations, mes expérimentations et les projets qui illustrent
                mon évolution. Il continuera à grandir avec mes nouvelles
                réalisations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
