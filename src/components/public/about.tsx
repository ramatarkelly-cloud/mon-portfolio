
export function About() {
    return (
      <section id="apropos" className="bg-muted/40 px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-secondary">
            À propos
          </p>
  
          <h2 className="max-w-2xl font-heading text-3xl font-bold text-primary md:text-4xl">
            Entre stratégie, créativité et digital.
          </h2>
  
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-lg leading-relaxed text-foreground">
                Je suis Ramata Kelly, référente digitale, avec un parcours
                orienté vers le marketing, la communication et le développement
                commercial.
              </p>
  
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Mes expériences professionnelles m'ont permis de développer
                mon sens de la relation client, de la stratégie commerciale et
                de la communication. Aujourd'hui, je renforce ces compétences
                grâce à ma formation en marketing digital, création de contenu,
                design et gestion de projet.
              </p>
            </div>
  
            <div className="flex flex-col justify-center gap-6">
              <div className="border-l-4 border-secondary pl-5">
                <h3 className="font-heading text-lg font-semibold text-primary">
                  Ma démarche
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Comprendre les besoins, imaginer des solutions adaptées et
                  transformer les idées en projets concrets.
                </p>
              </div>
  
              <div className="border-l-4 border-primary pl-5">
                <h3 className="font-heading text-lg font-semibold text-primary">
                  Mon objectif
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Accompagner les marques et les organisations dans leur
                  développement grâce à une approche stratégique et digitale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  