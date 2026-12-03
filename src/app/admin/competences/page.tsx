
import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function verifierAdmin() {
  const supabase = await creerClientServeur();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.id !== process.env.ADMIN_USER_ID) {
    redirect("/admin/login");
  }

  return supabase;
}

async function ajouterCompetence(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const nom = String(formData.get("nom") ?? "").trim();
  const categorie = String(formData.get("categorie") ?? "").trim();
  const niveau = String(formData.get("niveau") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const ordre = Number(formData.get("ordre") ?? 0);
  const visible = formData.get("visible") === "on";

  if (!nom || !categorie || !Number.isFinite(ordre)) {
    redirect("/admin/competences?erreur=champs");
  }

  const { error } = await supabase.from("competences").insert({
    nom,
    categorie,
    niveau: niveau || null,
    description: description || null,
    ordre,
    visible,
  });

  if (error) {
    redirect("/admin/competences?erreur=ajout");
  }

  revalidatePath("/");
  revalidatePath("/admin/competences");
  redirect("/admin/competences?message=ajoutee");
}

async function modifierCompetence(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const id = Number(formData.get("id"));
  const nom = String(formData.get("nom") ?? "").trim();
  const categorie = String(formData.get("categorie") ?? "").trim();
  const niveau = String(formData.get("niveau") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const ordre = Number(formData.get("ordre") ?? 0);
  const visible = formData.get("visible") === "on";

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !nom ||
    !categorie ||
    !Number.isFinite(ordre)
  ) {
    redirect("/admin/competences?erreur=champs");
  }

  const { error } = await supabase
    .from("competences")
    .update({
      nom,
      categorie,
      niveau: niveau || null,
      description: description || null,
      ordre,
      visible,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/competences?erreur=modification");
  }

  revalidatePath("/");
  revalidatePath("/admin/competences");
  redirect("/admin/competences?message=modifiee");
}

async function supprimerCompetence(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect("/admin/competences?erreur=id");
  }

  const { error } = await supabase
    .from("competences")
    .delete()
    .eq("id", id);

  if (error) {
    redirect("/admin/competences?erreur=suppression");
  }

  revalidatePath("/");
  revalidatePath("/admin/competences");
  redirect("/admin/competences?message=supprimee");
}

type Competence = {
  id: number;
  nom: string;
  categorie: string;
  niveau: string | null;
  description: string | null;
  ordre: number;
  visible: boolean;
};

type PageProps = {
  searchParams: Promise<{
    message?: string;
    erreur?: string;
  }>;
};

export default async function CompetencesPage({
  searchParams,
}: PageProps) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("competences")
    .select(
      "id, nom, categorie, niveau, description, ordre, visible"
    )
    .order("ordre", { ascending: true });

  const competences = (data ?? []) as Competence[];

  const messages: Record<string, string> = {
    ajoutee: "La compétence a été ajoutée.",
    modifiee: "La compétence a été modifiée.",
    supprimee: "La compétence a été supprimée.",
  };

  const erreurs: Record<string, string> = {
    champs: "Vérifie les champs obligatoires.",
    ajout: "Impossible d'ajouter la compétence.",
    modification: "Impossible de modifier la compétence.",
    suppression: "Impossible de supprimer la compétence.",
    id: "Identifiant invalide.",
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Administration
        </p>
        <h1 className="text-3xl font-bold text-foreground">
          Gestion des compétences
        </h1>
        <p className="mt-2 text-muted-foreground">
          Ajoute, organise et mets à jour les compétences affichées
          sur ton portfolio.
        </p>
      </div>

      {params.message && messages[params.message] && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {messages[params.message]}
        </div>
      )}

      {params.erreur && erreurs[params.erreur] && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {erreurs[params.erreur]}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Erreur lors du chargement des compétences : {error.message}
        </div>
      )}

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-foreground">
          Ajouter une compétence
        </h2>

        <form action={ajouterCompetence} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="nom" className="mb-2 block text-sm font-medium">
                Nom de la compétence *
              </label>
              <input
                id="nom"
                name="nom"
                required
                placeholder="Ex. Marketing digital"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="categorie" className="mb-2 block text-sm font-medium">
                Catégorie *
              </label>
              <input
                id="categorie"
                name="categorie"
                required
                placeholder="Ex. Marketing digital & stratégie"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="niveau" className="mb-2 block text-sm font-medium">
                Niveau
              </label>
              <input
                id="niveau"
                name="niveau"
                placeholder="Ex. Intermédiaire"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="ordre" className="mb-2 block text-sm font-medium">
                Ordre d'affichage
              </label>
              <input
                id="ordre"
                name="ordre"
                type="number"
                defaultValue={0}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              placeholder="Description facultative..."
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <label className="flex items-center gap-3 text-sm text-foreground">
            <input
              type="checkbox"
              name="visible"
              defaultChecked
              className="h-4 w-4 accent-primary"
            />
            Afficher cette compétence sur le portfolio
          </label>

          <button
            type="submit"
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ajouter la compétence
          </button>
        </form>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-foreground">
            Compétences enregistrées
          </h2>
          <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
            {competences.length} compétence(s)
          </span>
        </div>

        {competences.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="font-medium text-foreground">
              Aucune compétence enregistrée
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Utilise le formulaire ci-dessus pour ajouter ta première compétence.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {competences.map((competence) => (
              <article
                key={competence.id}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <form action={modifierCompetence} className="space-y-5">
                  <input
                    type="hidden"
                    name="id"
                    value={competence.id}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-muted-foreground">
                      Compétence #{competence.ordre}
                    </p>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        competence.visible
                          ? "bg-green-100 text-green-800"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {competence.visible ? "Visible" : "Masquée"}
                    </span>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Nom *
                      </label>
                      <input
                        name="nom"
                        required
                        defaultValue={competence.nom}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Catégorie *
                      </label>
                      <input
                        name="categorie"
                        required
                        defaultValue={competence.categorie}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Niveau
                      </label>
                      <input
                        name="niveau"
                        defaultValue={competence.niveau ?? ""}
                        placeholder="Ex. Intermédiaire"
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Ordre d'affichage
                      </label>
                      <input
                        name="ordre"
                        type="number"
                        defaultValue={competence.ordre}
                        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Description
                    </label>
                    <textarea
                      name="description"
                      rows={2}
                      defaultValue={competence.description ?? ""}
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
                    />
                  </div>

                  <label className="flex items-center gap-3 text-sm text-foreground">
                    <input
                      type="checkbox"
                      name="visible"
                      defaultChecked={competence.visible}
                      className="h-4 w-4 accent-primary"
                    />
                    Visible sur le portfolio
                  </label>

                  <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                    <button
                      type="submit"
                      className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Enregistrer les modifications
                    </button>
                  </div>
                </form>

                <form action={supprimerCompetence} className="mt-3">
                  <input
                    type="hidden"
                    name="id"
                    value={competence.id}
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Supprimer cette compétence
                  </button>
                </form>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
