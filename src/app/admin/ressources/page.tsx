
import { randomUUID } from "node:crypto";
import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type TypeRessource = "document" | "lien";

type Ressource = {
  id: string;
  titre: string;
  type: TypeRessource;
  module: string | null;
  thematique: string | null;
  competence: string | null;
  description: string | null;
  fichier_url: string | null;
  lien_externe: string | null;
  ordre: number;
  created_at: string;
};

async function verifierAdmin() {
  const supabase = await creerClientServeur();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || user.id !== process.env.ADMIN_USER_ID) {
    redirect("/admin/login");
  }

  return supabase;
}

function valeur(formData: FormData, nom: string) {
  return String(formData.get(nom) ?? "").trim();
}

function nombre(formData: FormData, nom: string) {
  const resultat = Number.parseInt(valeur(formData, nom), 10);
  return Number.isNaN(resultat) ? 0 : resultat;
}

function urlValide(texte: string) {
  try {
    const url = new URL(texte);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

async function televerserPDF(formData: FormData) {
  const fichier = formData.get("fichier");

  if (!(fichier instanceof File) || fichier.size === 0) {
    return null;
  }

  if (
    fichier.type !== "application/pdf" ||
    fichier.size > 10 * 1024 * 1024
  ) {
    redirect("/admin/ressources?erreur=fichier");
  }

  const supabase = await verifierAdmin();
  const chemin = `ressources/${randomUUID()}.pdf`;

  const { error } = await supabase.storage
    .from("portfolio-documents")
    .upload(chemin, fichier, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) {
    console.error("Erreur importation ressource :", error.message);
    redirect("/admin/ressources?erreur=upload");
  }

  const { data } = supabase.storage
    .from("portfolio-documents")
    .getPublicUrl(chemin);

  return data.publicUrl;
}

async function actualiser() {
  revalidatePath("/admin/ressources");
}

export async function ajouterRessource(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const titre = valeur(formData, "titre");
  const type = valeur(formData, "type") as TypeRessource;
  const lien = valeur(formData, "lien_externe");

  if (!titre || !["document", "lien"].includes(type)) {
    redirect("/admin/ressources?erreur=champs");
  }

  const fichierUrl = await televerserPDF(formData);

  if (type === "document" && !fichierUrl) {
    redirect("/admin/ressources?erreur=fichier-obligatoire");
  }

  if (type === "lien" && !urlValide(lien)) {
    redirect("/admin/ressources?erreur=lien");
  }

  const { error } = await supabase.from("ressources").insert({
    titre,
    type,
    module: valeur(formData, "module") || null,
    thematique: valeur(formData, "thematique") || null,
    competence: valeur(formData, "competence") || null,
    description: valeur(formData, "description") || null,
    fichier_url: type === "document" ? fichierUrl : null,
    lien_externe: type === "lien" ? lien : null,
    ordre: nombre(formData, "ordre"),
  });

  if (error) {
    console.error("Erreur ajout ressource :", error.message);
    redirect("/admin/ressources?erreur=enregistrement");
  }

  await actualiser();
  redirect("/admin/ressources?succes=ajout");
}

export async function modifierRessource(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const id = valeur(formData, "id");
  const titre = valeur(formData, "titre");
  const type = valeur(formData, "type") as TypeRessource;
  const lien = valeur(formData, "lien_externe");
  const ancienFichier = valeur(formData, "fichier_url");

  if (!id || !titre || !["document", "lien"].includes(type)) {
    redirect("/admin/ressources?erreur=champs");
  }

  const nouveauFichier = await televerserPDF(formData);
  const fichierUrl = nouveauFichier || ancienFichier;

  if (type === "document" && !fichierUrl) {
    redirect("/admin/ressources?erreur=fichier-obligatoire");
  }

  if (type === "lien" && !urlValide(lien)) {
    redirect("/admin/ressources?erreur=lien");
  }

  const { error } = await supabase
    .from("ressources")
    .update({
      titre,
      type,
      module: valeur(formData, "module") || null,
      thematique: valeur(formData, "thematique") || null,
      competence: valeur(formData, "competence") || null,
      description: valeur(formData, "description") || null,
      fichier_url: type === "document" ? fichierUrl : null,
      lien_externe: type === "lien" ? lien : null,
      ordre: nombre(formData, "ordre"),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("Erreur modification ressource :", error.message);
    redirect("/admin/ressources?erreur=modification");
  }

  await actualiser();
  redirect("/admin/ressources?succes=modification");
}

export async function supprimerRessource(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) {
    redirect("/admin/ressources?erreur=suppression");
  }

  const { error } = await supabase
    .from("ressources")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Erreur suppression ressource :", error.message);
    redirect("/admin/ressources?erreur=suppression");
  }

  await actualiser();
  redirect("/admin/ressources?succes=suppression");
}

function Champ({
  label,
  name,
  defaultValue = "",
  required = false,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  required?: boolean;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <input
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

export default async function RessourcesPage({
  searchParams,
}: {
  searchParams: Promise<{
    succes?: string;
    erreur?: string;
    q?: string;
    type?: string;
    module?: string;
  }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("ressources")
    .select("*")
    .order("ordre", { ascending: true })
    .order("created_at", { ascending: false });

  const ressources = (data ?? []) as Ressource[];

  const modules = Array.from(
    new Set(
      ressources
        .map((item) => item.module)
        .filter((module): module is string => Boolean(module))
    )
  ).sort();

  const recherche = (params.q ?? "").toLowerCase().trim();

  const ressourcesFiltrees = ressources.filter((item) => {
    const correspondRecherche = [
      item.titre,
      item.description ?? "",
      item.module ?? "",
      item.thematique ?? "",
      item.competence ?? "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(recherche);

    const correspondType =
      !params.type || params.type === "tous" || item.type === params.type;

    const correspondModule =
      !params.module || params.module === "tous" || item.module === params.module;

    return correspondRecherche && correspondType && correspondModule;
  });

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Cours & ressources
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Organise tes supports de cours, documents pédagogiques et ressources externes.
        </p>
      </header>

      {params.succes && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          Opération effectuée avec succès.
        </p>
      )}

      {params.erreur && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {params.erreur === "fichier"
            ? "Le fichier doit être un PDF de 10 Mo maximum."
            : params.erreur === "upload"
              ? "Impossible d'importer le fichier. Vérifie le stockage Supabase."
              : params.erreur === "fichier-obligatoire"
                ? "Ajoute un document PDF pour cette ressource."
                : params.erreur === "lien"
                  ? "Saisis une adresse web valide commençant par https:// ou http://."
                  : "Une erreur est survenue. Vérifie les champs et réessaie."}
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Impossible de charger les ressources : {error.message}
        </p>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter une ressource
        </h2>

        <form
          action={ajouterRessource}
          className="grid gap-4 md:grid-cols-2"
        >
          <Champ label="Titre *" name="titre" required />

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#0B1530]">Type *</span>
            <select
              name="type"
              required
              defaultValue="document"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="document">Document PDF</option>
              <option value="lien">Lien externe</option>
            </select>
          </label>

          <Champ label="Module" name="module" />
          <Champ label="Thématique" name="thematique" />
          <Champ label="Compétence associée" name="competence" />
          <Champ label="Ordre d'affichage" name="ordre" defaultValue={0} />

          <label className="block space-y-1 md:col-span-2">
            <span className="text-sm font-medium text-[#0B1530]">Description</span>
            <textarea
              name="description"
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#113596] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#0B1530]">
              Fichier PDF
            </span>
            <input
              type="file"
              name="fichier"
              accept="application/pdf,.pdf"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            />
            <span className="text-xs text-gray-500">
              PDF uniquement, 10 Mo maximum.
            </span>
          </label>

          <Champ label="Lien externe (YouTube, article, tutoriel…)" name="lien_externe" />

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 md:col-span-2"
          >
            Ajouter la ressource
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Bibliothèque des ressources
          </h2>
          <p className="text-sm text-gray-500">
            {ressourcesFiltrees.length} résultat(s) sur {ressources.length} ressource(s)
          </p>
        </div>

        <form
          method="GET"
          className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 md:grid-cols-4"
        >
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Rechercher une ressource..."
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm md:col-span-2"
          />

          <select
            name="type"
            defaultValue={params.type ?? "tous"}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="tous">Tous les types</option>
            <option value="document">Documents</option>
            <option value="lien">Liens externes</option>
          </select>

          <select
            name="module"
            defaultValue={params.module ?? "tous"}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="tous">Tous les modules</option>
            {modules.map((module) => (
              <option key={module} value={module}>
                {module}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white md:col-span-3"
          >
            Rechercher et filtrer
          </button>

          <a
            href="/admin/ressources"
            className="rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium text-[#0B1530]"
          >
            Réinitialiser
          </a>
        </form>

        {ressourcesFiltrees.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucune ressource trouvée.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-[#0B1530]">
                <tr>
                  <th className="p-4">Ressource</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Module</th>
                  <th className="p-4">Thématique</th>
                  <th className="p-4">Accès</th>
                  <th className="p-4">Gestion</th>
                </tr>
              </thead>
              <tbody>
                {ressourcesFiltrees.map((item) => (
                  <tr key={item.id} className="border-t border-gray-100 align-top">
                    <td className="p-4">
                      <p className="font-semibold text-[#0B1530]">{item.titre}</p>
                      {item.competence && (
                        <p className="mt-1 text-xs text-gray-500">
                          Compétence : {item.competence}
                        </p>
                      )}
                    </td>
                    <td className="p-4">
                      {item.type === "document" ? "Document PDF" : "Lien externe"}
                    </td>
                    <td className="p-4">{item.module || "—"}</td>
                    <td className="p-4">{item.thematique || "—"}</td>
                    <td className="p-4">
                      {item.type === "document" && item.fichier_url ? (
                        <a
                          href={item.fichier_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#113596] underline"
                        >
                          Ouvrir le PDF
                        </a>
                      ) : item.lien_externe ? (
                        <a
                          href={item.lien_externe}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#113596] underline"
                        >
                          Ouvrir le lien
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="space-y-2 p-4">
                      <details>
                        <summary className="cursor-pointer font-medium text-[#113596]">
                          Modifier
                        </summary>

                        <form
                          action={modifierRessource}
                          className="mt-3 min-w-[280px] space-y-3 rounded-lg bg-gray-50 p-3"
                        >
                          <input type="hidden" name="id" value={item.id} />
                          <input
                            type="hidden"
                            name="fichier_url"
                            value={item.fichier_url ?? ""}
                          />

                          <Champ label="Titre" name="titre" defaultValue={item.titre} />

                          <label className="block space-y-1">
                            <span className="text-sm font-medium">Type</span>
                            <select
                              name="type"
                              defaultValue={item.type}
                              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                            >
                              <option value="document">Document PDF</option>
                              <option value="lien">Lien externe</option>
                            </select>
                          </label>

                          <Champ label="Module" name="module" defaultValue={item.module ?? ""} />
                          <Champ label="Thématique" name="thematique" defaultValue={item.thematique ?? ""} />
                          <Champ label="Compétence" name="competence" defaultValue={item.competence ?? ""} />
                          <Champ label="Ordre" name="ordre" defaultValue={item.ordre} />

                          <label className="block space-y-1">
                            <span className="text-sm font-medium">Description</span>
                            <textarea
                              name="description"
                              rows={3}
                              defaultValue={item.description ?? ""}
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                            />
                          </label>

                          <label className="block space-y-1">
                            <span className="text-sm font-medium">Remplacer le PDF</span>
                            <input
                              type="file"
                              name="fichier"
                              accept="application/pdf,.pdf"
                              className="w-full text-xs"
                            />
                          </label>

                          <Champ
                            label="Lien externe"
                            name="lien_externe"
                            defaultValue={item.lien_externe ?? ""}
                          />

                          <button
                            type="submit"
                            className="w-full rounded-lg bg-[#113596] px-3 py-2 text-sm font-semibold text-white"
                          >
                            Enregistrer
                          </button>
                        </form>
                      </details>

                      <details>
                        <summary className="cursor-pointer text-sm font-medium text-red-600">
                          Supprimer
                        </summary>
                        <div className="mt-2 rounded-lg bg-red-50 p-3">
                          <p className="mb-2 text-xs text-red-700">
                            Confirmer la suppression de « {item.titre} » ?
                          </p>
                          <form action={supprimerRessource}>
                            <input type="hidden" name="id" value={item.id} />
                            <button
                              type="submit"
                              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white"
                            >
                              Confirmer la suppression
                            </button>
                          </form>
                        </div>
                      </details>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
