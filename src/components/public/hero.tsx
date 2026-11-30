export function Hero() {
    return (
      <section
        id="accueil"
        className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24"
      >
        <div>
          <p className="mb-4 text-base font-medium text-muted-foreground">
            ART KELLY
          </p>
          <h1>Ramata Kelly</h1>
          <p className="mt-4 font-heading text-xl font-semibold text-primary">
            Référente digitale · Branding et direction artistique
          </p>
          <div className="my-6 h-2 w-16 rounded-full bg-secondary" aria-hidden="true" />
          <p className="max-w-[70ch] text-base text-foreground">
            Je conçois des identités visuelles et des communications qui donnent
            de la force aux marques.
          </p>
  
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projets"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-primary px-6 font-medium text-primary transition-colors hover:bg-muted active:scale-[0.98]"
            >
              Me contacter
            </a>
          </div>
        </div>
  
        <div
          role="img"
          aria-label="Emplacement de la photo de Ramata Kelly"
          className="mx-auto flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-xl bg-muted"
        >
          <span className="font-heading text-5xl font-bold text-primary">RK</span>
        </div>
      </section>
    );
  }
  