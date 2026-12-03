
import { lireCertifications } from "@/lib/certifications";

export async function Certifications() {
  const certifications = await lireCertifications();

  if (certifications.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      className="bg-[#F4F6FB] px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Reconnaissances professionnelles
          </p>

          <h2 className="mb-5 font-[Montserrat] text-3xl font-bold text-[#113596] md:text-4xl">
            Certifications & attestations
          </h2>

          <p className="leading-8 text-[#5B6477]">
            Les certifications et attestations qui témoignent de mon
            parcours de formation et du développement continu de mes
            compétences.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((certification) => (
            <article
              key={certification.id}
              className="rounded-2xl border border-[#113596]/10 bg-white p-7 transition-shadow hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F6FB]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#113596"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3l2.7 2 3.4.3.8 3.3 2.1 2.4-1.3 3.2.3 3.4-3.1 1.4-2 2.7-3.3-.8-3.3.8-2-2.7-3.1-1.4.3-3.4-1.3-3.2 2.1-2.4.8-3.3 3.4-.3L12 3z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12l2 2 4-4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {certification.date_obtention && (
                <p className="mb-3 text-sm font-semibold text-[#F76706]">
                  Obtenue le{" "}
                  {new Date(
                    `${certification.date_obtention}T12:00:00`
                  ).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              )}

              <h3 className="mb-2 font-[Montserrat] text-xl font-bold text-[#113596]">
                {certification.nom}
              </h3>

              <p className="mb-4 font-semibold text-[#0B1530]">
                {certification.organisme}
              </p>

              {certification.description && (
                <p className="mb-6 leading-7 text-[#5B6477]">
                  {certification.description}
                </p>
              )}

              <div className="flex flex-wrap gap-3 border-t border-[#E3E8F2] pt-5">
                {certification.fichier_url && (
                  <a
                    href={certification.fichier_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg bg-[#113596] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Consulter l'attestation
                  </a>
                )}

                {certification.lien_verification && (
                  <a
                    href={certification.lien_verification}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg border border-[#113596] px-4 py-2.5 text-sm font-semibold text-[#113596] transition-colors hover:bg-[#F4F6FB]"
                  >
                    Vérifier le certificat
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
