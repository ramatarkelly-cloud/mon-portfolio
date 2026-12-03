
"use server";

import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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

async function actualiser() {
  revalidatePath("/admin/seo");
  revalidatePath("/");
}

export async function ajouterSeo(formData: FormData) {
  const supabase = await verifierAdmin();

  const page = valeur(formData, "page");

  if (!page) {
    redirect("/admin/seo?erreur=champs-obligatoires");
  }

  const { error } = await supabase.from("seo").insert({
    page,
    titre: valeur(formData, "titre") || null,
    description: valeur(formData, "description") || null,
    mots_cles: valeur(formData, "mots_cles") || null,
    image_partage: valeur(formData, "image_partage") || null,
  });

  if (error) {
    redirect("/admin/seo?erreur=ajout");
  }

  await actualiser();
  redirect("/admin/seo?succes=ajout");
}

export async function modifierSeo(formData: FormData) {
  const supabase = await verifierAdmin();

  const id = valeur(formData, "id");
  const page = valeur(formData, "page");

  if (!id || !page) {
    redirect("/admin/seo?erreur=champs-obligatoires");
  }

  const { error } = await supabase
    .from("seo")
    .update({
      page,
      titre: valeur(formData, "titre") || null,
      description: valeur(formData, "description") || null,
      mots_cles: valeur(formData, "mots_cles") || null,
      image_partage: valeur(formData, "image_partage") || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/seo?erreur=modification");
  }

  await actualiser();
  redirect("/admin/seo?succes=modification");
}

export async function supprimerSeo(formData: FormData) {
  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) {
    redirect("/admin/seo?erreur=suppression");
  }

  const { error } = await supabase
    .from("seo")
    .delete()
    .eq("id", id);

  if (error) {
    redirect("/admin/seo?erreur=suppression");
  }

  await actualiser();
  redirect("/admin/seo?succes=suppression");
}

type ParametreSeo = {
  id: number;
  page: string;
  titre: string | null;
  description: string | null;
  mots_cles: string | null;
  image_partage: string | null;
};

function Champ({
  label,
  name,
  defaultValue = "",
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

function ZoneTexte({
  label,
  name,
  defaultValue = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
}) {
  return (
    <label className="block space-y-1 md:col-span-2">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={3}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

export default async function SeoPage({
  searchParams,
}: {
  searchParams: Promise<{ succes?: string; erreur?: string }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("seo")
    .select("id, page, titre, description, mots_cles, image_partage")
    .order("id", { ascending: true });

  const parametres = (data ?? []) as ParametreSeo[];

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Référencement SEO
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Gère les titres, descriptions, mots-clés et images de partage de tes pages.
        </p>
      </header>

      {params.succes && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          Opération effectuée avec succès.
        </p>
      )}

      {params.erreur && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Une erreur est survenue. Vérifie les champs et réessaie.
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Impossible de charger les paramètres SEO : {error.message}
        </p>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter une page SEO
        </h2>

        <form action={ajouterSeo} className="grid gap-4 md:grid-cols-2">
          <Champ label="Nom de la page *" name="page" />
          <Champ label="Titre SEO" name="titre" />
          <ZoneTexte label="Description SEO" name="description" />
          <ZoneTexte label="Mots-clés (séparés par des virgules)" name="mots_cles" />
          <div className="md:col-span-2">
            <Champ label="URL de l'image de partage" name="image_partage" type="url" />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 md:col-span-2"
          >
            Ajouter la page SEO
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Pages SEO enregistrées
          </h2>
          <p className="text-sm text-gray-500">
            {parametres.length} page(s)
          </p>
        </div>

        {parametres.length === 0 && !error && (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucune page SEO enregistrée pour le moment.
          </p>
        )}

        {parametres.map((item) => (
          <article
            key={item.id}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-semibold text-[#0B1530]">{item.page}</h3>

            <form action={modifierSeo} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={item.id} />

              <Champ label="Nom de la page *" name="page" defaultValue={item.page} />
              <Champ label="Titre SEO" name="titre" defaultValue={item.titre ?? ""} />
              <ZoneTexte
                label="Description SEO"
                name="description"
                defaultValue={item.description ?? ""}
              />
              <ZoneTexte
                label="Mots-clés"
                name="mots_cles"
                defaultValue={item.mots_cles ?? ""}
              />
              <div className="md:col-span-2">
                <Champ
                  label="URL de l'image de partage"
                  name="image_partage"
                  type="url"
                  defaultValue={item.image_partage ?? ""}
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Enregistrer les modifications
              </button>
            </form>

            <form action={supprimerSeo}>
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                className="text-sm font-medium text-red-600 underline"
              >
                Supprimer cette page SEO
              </button>
            </form>
          </article>
        ))}
      </section>
    </main>
  );
}
