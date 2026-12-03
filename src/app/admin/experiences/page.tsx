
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

async function ajouterParcours(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const type = String(formData.get("type") ?? "");
  const poste = String(formData.get("poste") ?? "").trim();
  const organisation = String(formData.get("organisation") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const lieu = String(formData.get("lieu") ?? "").trim();
  const date_debut = String(formData.get("date_debut") ?? "");
  const date_fin = String(formData.get("date_fin") ?? "");
  const en_cours = formData.get("en_cours") === "on";
  const ordre = Number(formData.get("ordre") ?? 0);
  const visible = formData.get("visible") === "on";

  if (
    !["experience", "formation"].includes(type) ||
    !poste ||
    !organisation ||
    !Number.isFinite(ordre)
  ) {
    redirect("/admin/experiences?erreur=champs");
  }

  const { error } = await supabase.from("experiences").insert({
    type,
    poste,
    organisation,
    description: description || null,
    lieu: lieu || null,
    date_debut: date_debut || null,
    date_fin: en_cours ? null : date_fin || null,
    en_cours,
    ordre,
    visible,
  });

  if (error) {
    redirect("/admin/experiences?erreur=ajout");
  }

  revalidatePath("/");
  revalidatePath("/admin/experiences");
  redirect("/admin/experiences?message=ajoute");
}

async function modifierParcours(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const id = Number(formData.get("id"));
  const type = String(formData.get("type") ?? "");
  const poste = String(formData.get("poste") ?? "").trim();
  const organisation = String(formData.get("organisation") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const lieu = String(formData.get("lieu") ?? "").trim();
  const date_debut = String(formData.get("date_debut") ?? "");
  const date_fin = String(formData.get("date_fin") ?? "");
  const en_cours = formData.get("en_cours") === "on";
  const ordre = Number(formData.get("ordre") ?? 0);
  const visible = formData.get("visible") === "on";

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    !["experience", "formation"].includes(type) ||
    !poste ||
    !organisation ||
    !Number.isFinite(ordre)
  ) {
    redirect("/admin/experiences?erreur=champs");
  }

  const { error } = await supabase
    .from("experiences")
    .update({
      type,
      poste,
      organisation,
      description: description || null,
      lieu: lieu || null,
      date_debut: date_debut || null,
      date_fin: en_cours ? null : date_fin || null,
      en_cours,
      ordre,
      visible,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/experiences?erreur=modification");
  }

  revalidatePath("/");
  revalidatePath("/admin/experiences");
  redirect("/admin/experiences?message=modifie");
}

async function supprimerParcours(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = Number(formData.get("id"));

  if (!Number.isSafeInteger(id) || id <= 0) {
    redirect("/admin/experiences?erreur=id");
  }

  const { error } = await supabase
    .from("experiences")
    .delete()
    .eq("id", id);

  if (error) {
    redirect("/admin/experiences?erreur=suppression");
  }

  revalidatePath("/");
  revalidatePath("/admin/experiences");
  redirect("/admin/experiences?message=supprime");
}

type Parcours = {
  id: number;
  type: string;
  poste: string;
  organisation: string;
  description: string | null;
  lieu: string | null;
  date_debut: string | null;
  date_fin: string | null;
  en_cours: boolean;
  ordre: number;
  visible: boolean;
};

type PageProps = {
  searchParams: Promise<{
    message?: string;
    erreur?: string;
  }>;
};

function formatDate(date: string | null) {
  if (!date) return "";

  return new Date(`${date}T12:00:00`).toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });
}

export default async function ExperiencesPage({
  searchParams,
}: PageProps) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("experiences")
    .select(
      "id, type, poste, organisation, description, lieu, date_debut, date_fin, en_cours, ordre, visible"
    )
    .order("ordre", { ascending: true });

  const parcours = (data ?? []) as Parcours[];

  const messages: Record<string, string> = {
    ajoute: "L'entrée a été ajoutée.",
    modifie: "Les modifications ont été enregistrées.",
    supprime: "L'entrée a été supprimée.",
  };

  const erreurs: Record<string, string> = {
    champs: "Vérifie les champs obligatoires.",
    ajout: "Impossible d'ajouter cette entrée.",
    modification: "Impossible de modifier cette entrée.",
    suppression: "Impossible de supprimer cette entrée.",
    id: "Identifiant invalide.",
  };

  const experiences = parcours.filter((item) => item.type === "experience");
  const formations = parcours.filter((item) => item.type === "formation");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
          Administration
        </p>
        <h1 className="text-3xl font-bold text-foreground">
          Expériences & formations
        </h1>
        <p className="mt-2 text-muted-foreground">
          Gère ton parcours professionnel et académique depuis cet espace.
        </p>
      </header>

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
          Erreur de chargement : {error.message}
        </div>
      )}

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-foreground">
          Ajouter une entrée au parcours
        </h2>

        <form action={ajouterParcours} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="type" className="mb-2 block text-sm font-medium">
                Type de parcours *
              </label>
              <select
                id="type"
                name="type"
                required
                defaultValue="experience"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              >
                <option value="experience">Expérience professionnelle</option>
                <option value="formation">Formation académique</option>
              </select>
            </div>

            <div>
              <label htmlFor="poste" className="mb-2 block text-sm font-medium">
                Poste ou intitulé de formation *
              </label>
              <input
                id="poste"
                name="poste"
                required
                placeholder="Ex. Assistante Marketing & Commerciale"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="organisation" className="mb-2 block text-sm font-medium">
                Entreprise ou établissement *
              </label>
              <input
                id="organisation"
                name="organisation"
                required
                placeholder="Ex. Agro-Process"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="lieu" className="mb-2 block text-sm font-medium">
                Lieu
              </label>
              <input
                id="lieu"
                name="lieu"
                placeholder="Ex. Dakar, Sénégal"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="date_debut" className="mb-2 block text-sm font-medium">
                Date de début
              </label>
              <input
                id="date_debut"
                name="date_debut"
                type="date"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              />
            </div>

            <div>
              <label htmlFor="date_fin" className="mb-2 block text-sm font-medium">
                Date de fin
              </label>
              <input
                id="date_fin"
                name="date_fin"
                type="date"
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
              Description et missions
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Décris les missions, les activités ou le contenu de la formation..."
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                name="en_cours"
                className="h-4 w-4 accent-primary"
              />
              Parcours en cours
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                name="visible"
                defaultChecked
                className="h-4 w-4 accent-primary"
              />
              Afficher sur le portfolio
            </label>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Ajouter au parcours
          </button>
        </form>
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-foreground">
          Expériences professionnelles ({experiences.length})
        </h2>

        {experiences.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            Aucune expérience enregistrée.
          </p>
        )}

        {experiences.map((item) => (
          <ParcoursCard key={item.id} item={item} />
        ))}
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-foreground">
          Formations académiques ({formations.length})
        </h2>

        {formations.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            Aucune formation enregistrée.
          </p>
        )}

        {formations.map((item) => (
          <ParcoursCard key={item.id} item={item} />
        ))}
      </section>
    </div>
  );
}

function ParcoursCard({ item }: { item: Parcours }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <form action={modifierParcours} className="space-y-5">
        <input type="hidden" name="id" value={item.id} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-muted-foreground">
            {item.type === "formation" ? "Formation" : "Expérience"} #{item.ordre}
          </p>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            item.visible
              ? "bg-green-100 text-green-800"
              : "bg-muted text-muted-foreground"
          }`}>
            {item.visible ? "Visible" : "Masqué"}
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Type de parcours *
            </label>
            <select
              name="type"
              defaultValue={item.type}
              required
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            >
              <option value="experience">Expérience professionnelle</option>
              <option value="formation">Formation académique</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Poste ou intitulé *
            </label>
            <input
              name="poste"
              required
              defaultValue={item.poste}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Entreprise ou établissement *
            </label>
            <input
              name="organisation"
              required
              defaultValue={item.organisation}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Lieu</label>
            <input
              name="lieu"
              defaultValue={item.lieu ?? ""}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Date de début</label>
            <input
              name="date_debut"
              type="date"
              defaultValue={item.date_debut ?? ""}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Date de fin</label>
            <input
              name="date_fin"
              type="date"
              defaultValue={item.date_fin ?? ""}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
              disabled={item.en_cours}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Ordre d'affichage
            </label>
            <input
              name="ordre"
              type="number"
              defaultValue={item.ordre}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Description et missions
          </label>
          <textarea
            name="description"
            rows={3}
            defaultValue={item.description ?? ""}
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="en_cours"
              defaultChecked={item.en_cours}
              className="h-4 w-4 accent-primary"
            />
            En cours
          </label>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="visible"
              defaultChecked={item.visible}
              className="h-4 w-4 accent-primary"
            />
            Visible sur le portfolio
          </label>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-border pt-4">
          <button
            type="submit"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Enregistrer les modifications
          </button>
        </div>
      </form>

      <form action={supprimerParcours} className="mt-3">
        <input type="hidden" name="id" value={item.id} />
        <button
          type="submit"
          className="rounded-lg border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          Supprimer cette entrée
        </button>
      </form>
    </article>
  );
}
