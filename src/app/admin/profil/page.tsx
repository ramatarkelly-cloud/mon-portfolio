
import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { creerClientServeur } from "@/lib/supabase-server";

type ProfilAdminPageProps = {
  searchParams: Promise<{ enregistre?: string; erreur?: string }>;
};

const statutsProfessionnels = [
  "En poste",
  "En stage",
  "Disponible",
  "Disponible en freelance",
];

export default async function ProfilAdminPage({
  searchParams,
}: ProfilAdminPageProps) {
  const supabase = await creerClientServeur();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminId = process.env.ADMIN_USER_ID;

  if (!user || !adminId || user.id !== adminId) {
    redirect("/admin/login");
  }

  const { data: profil, error } = await supabase
    .from("profil")
    .select(
      "nom, titre, accroche, a_propos, statut_professionnel, photo_url, cv_url"
    )
    .eq("id", 1)
    .single();

  const params = await searchParams;

  async function enregistrerProfil(formData: FormData) {
    "use server";

    const client = await creerClientServeur();

    const {
      data: { user: utilisateur },
    } = await client.auth.getUser();

    const identifiantAdmin = process.env.ADMIN_USER_ID;

    if (
      !utilisateur ||
      !identifiantAdmin ||
      utilisateur.id !== identifiantAdmin
    ) {
      redirect("/admin/login");
    }

    const nom = String(formData.get("nom") ?? "").trim();
    const titre = String(formData.get("titre") ?? "").trim();
    const accroche = String(formData.get("accroche") ?? "").trim();
    const a_propos = String(formData.get("a_propos") ?? "").trim();

    const statutProfessionnel = String(
      formData.get("statut_professionnel") ?? ""
    ).trim();

    let photoUrl = String(formData.get("photo_url") ?? "").trim() || null;
    let cvUrl = String(formData.get("cv_url") ?? "").trim() || null;

    const photo = formData.get("photo_fichier");
    const fichierCv = formData.get("cv_fichier");

    if (!nom || !titre || !accroche || !a_propos) {
      redirect("/admin/profil?erreur=champs");
    }

    if (
      statutProfessionnel &&
      !statutsProfessionnels.includes(statutProfessionnel)
    ) {
      redirect("/admin/profil?erreur=statut");
    }

    // Importation de la photo
    if (photo instanceof File && photo.size > 0) {
      const typesImage = ["image/jpeg", "image/png", "image/webp"];

      if (
        !typesImage.includes(photo.type) ||
        photo.size > 2 * 1024 * 1024
      ) {
        redirect("/admin/profil?erreur=upload-photo");
      }

      const extensions: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      };

      const cheminPhoto = `profil/${randomUUID()}.${extensions[photo.type]}`;

      const { error: erreurPhoto } = await client.storage
        .from("portfolio-public")
        .upload(cheminPhoto, photo, {
          contentType: photo.type,
          upsert: false,
        });

      if (erreurPhoto) {
        console.error("Erreur importation photo :", erreurPhoto.message);
        redirect("/admin/profil?erreur=upload-photo");
      }

      const { data } = client.storage
        .from("portfolio-public")
        .getPublicUrl(cheminPhoto);

      photoUrl = data.publicUrl;
    }

    // Importation du CV
    if (fichierCv instanceof File && fichierCv.size > 0) {
      if (
        fichierCv.type !== "application/pdf" ||
        fichierCv.size > 5 * 1024 * 1024
      ) {
        redirect("/admin/profil?erreur=upload-cv");
      }

      const cheminCv = `cv/${randomUUID()}.pdf`;

      const { error: erreurCv } = await client.storage
        .from("portfolio-documents")
        .upload(cheminCv, fichierCv, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (erreurCv) {
        console.error("Erreur importation CV :", erreurCv.message);
        redirect("/admin/profil?erreur=upload-cv");
      }

      const { data } = client.storage
        .from("portfolio-documents")
        .getPublicUrl(cheminCv);

      cvUrl = data.publicUrl;
    }

    const { error: erreurEnregistrement } = await client
      .from("profil")
      .update({
        nom,
        titre,
        accroche,
        a_propos,
        statut_professionnel: statutProfessionnel || null,
        photo_url: photoUrl,
        cv_url: cvUrl,
      })
      .eq("id", 1)
      .select("id")
      .single();

    if (erreurEnregistrement) {
      console.error(
        "Erreur lors de la mise à jour du profil :",
        erreurEnregistrement.message
      );
      redirect("/admin/profil?erreur=enregistrement");
    }

    revalidatePath("/");
    revalidatePath("/admin/profil");
    redirect("/admin/profil?enregistre=1");
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            CONTENU DU PORTFOLIO
          </p>

          <h1 className="mt-3 text-3xl font-bold text-foreground">
            Profil et À propos
          </h1>

          <p className="mt-2 text-muted-foreground">
            Modifie les informations principales de ta présentation professionnelle.
          </p>
        </header>

        {params.enregistre === "1" && (
          <div
            role="status"
            className="mb-6 rounded-lg border border-success/30 bg-success/10 p-4 text-sm text-success"
          >
            Ton profil a bien été enregistré.
          </div>
        )}

        {params.erreur && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            {params.erreur === "champs"
              ? "Tous les champs obligatoires doivent être remplis."
              : params.erreur === "statut"
                ? "Le statut professionnel sélectionné est invalide."
                : params.erreur === "upload-photo"
                  ? "Importation de la photo impossible. Vérifie le format JPG, PNG ou WebP, la limite de 2 Mo et les autorisations Supabase."
                  : params.erreur === "upload-cv"
                    ? "Importation du CV impossible. Vérifie le format PDF, la limite de 5 Mo et les autorisations Supabase."
                    : "L'enregistrement a échoué. Vérifie la connexion à Supabase et les autorisations."}
          </div>
        )}

        {error || !profil ? (
          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-semibold text-foreground">
              Impossible de charger le profil
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Vérifie que la table profil contient bien un enregistrement avec id égal à 1.
            </p>
          </section>
        ) : (
          <form
            action={enregistrerProfil}
            encType="multipart/form-data"
            className="space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div>
              <label htmlFor="nom" className="mb-2 block text-sm font-semibold text-foreground">
                Nom et prénom
              </label>
              <input
                id="nom"
                name="nom"
                type="text"
                required
                defaultValue={profil.nom ?? ""}
                className="min-h-12 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="titre" className="mb-2 block text-sm font-semibold text-foreground">
                Titre professionnel
              </label>
              <input
                id="titre"
                name="titre"
                type="text"
                required
                defaultValue={profil.titre ?? ""}
                className="min-h-12 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="statut_professionnel" className="mb-2 block text-sm font-semibold text-foreground">
                Statut professionnel
              </label>
              <select
                id="statut_professionnel"
                name="statut_professionnel"
                defaultValue={profil.statut_professionnel ?? ""}
                className="min-h-12 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground"
              >
                <option value="">Ne pas afficher de statut</option>
                {statutsProfessionnels.map((statut) => (
                  <option key={statut} value={statut}>
                    {statut}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="accroche" className="mb-2 block text-sm font-semibold text-foreground">
                Accroche professionnelle
              </label>
              <textarea
                id="accroche"
                name="accroche"
                required
                rows={3}
                defaultValue={profil.accroche ?? ""}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="a_propos" className="mb-2 block text-sm font-semibold text-foreground">
                Présentation « À propos »
              </label>
              <textarea
                id="a_propos"
                name="a_propos"
                required
                rows={7}
                defaultValue={profil.a_propos ?? ""}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div className="space-y-4 border-t border-border pt-6">
              <h2 className="text-lg font-semibold text-foreground">
                Photo de profil
              </h2>

              {profil.photo_url && (
                <div className="space-y-2">
                  <img
                    src={profil.photo_url}
                    alt="Photo de profil actuelle"
                    className="h-36 w-36 rounded-xl object-cover"
                  />
                  <p className="text-sm text-muted-foreground">
                    Photo actuellement enregistrée.
                  </p>
                </div>
              )}

              <label htmlFor="photo_fichier" className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Importer une photo
                </span>
                <input
                  id="photo_fichier"
                  name="photo_fichier"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                />
                <span className="block text-xs text-muted-foreground">
                  JPG, PNG ou WebP uniquement. 2 Mo maximum.
                </span>
              </label>

              <label htmlFor="photo_url" className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Ou saisir une URL de photo existante
                </span>
                <input
                  id="photo_url"
                  name="photo_url"
                  type="url"
                  defaultValue={profil.photo_url ?? ""}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                />
              </label>
            </div>

            <div className="space-y-4 border-t border-border pt-6">
              <h2 className="text-lg font-semibold text-foreground">
                CV professionnel
              </h2>

              {profil.cv_url && (
                <p className="text-sm text-muted-foreground">
                  Un CV est déjà enregistré.{" "}
                  <a
                    href={profil.cv_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-primary underline"
                  >
                    Consulter le CV actuel
                  </a>
                </p>
              )}

              <label htmlFor="cv_fichier" className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Importer un nouveau CV
                </span>
                <input
                  id="cv_fichier"
                  name="cv_fichier"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                />
                <span className="block text-xs text-muted-foreground">
                  PDF uniquement. 5 Mo maximum.
                </span>
              </label>

              <label htmlFor="cv_url" className="block space-y-2">
                <span className="text-sm font-medium text-foreground">
                  Ou saisir un lien de CV existant
                </span>
                <input
                  id="cv_url"
                  name="cv_url"
                  type="url"
                  defaultValue={profil.cv_url ?? ""}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm"
                />
              </label>
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
              <button
                type="reset"
                className="min-h-12 rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-muted"
              >
                Annuler les modifications
              </button>

              <button
                type="submit"
                className="min-h-12 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90"
              >
                Enregistrer le profil
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
