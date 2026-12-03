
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

function nombre(formData: FormData, nom: string) {
  const resultat = Number.parseInt(valeur(formData, nom), 10);
  return Number.isNaN(resultat) ? 0 : resultat;
}

async function actualiser() {
  revalidatePath("/admin/reseaux");
  revalidatePath("/");
}

export async function ajouterLien(formData: FormData) {
  const supabase = await verifierAdmin();

  const plateforme = valeur(formData, "plateforme");
  const url = valeur(formData, "url");

  if (!plateforme || !url) {
    redirect("/admin/reseaux?erreur=champs-obligatoires");
  }

  const { error } = await supabase.from("liens_sociaux").insert({
    plateforme,
    url,
    libelle: valeur(formData, "libelle") || null,
    ordre: nombre(formData, "ordre"),
    visible: formData.get("visible") === "on",
  });

  if (error) {
    redirect("/admin/reseaux?erreur=ajout");
  }

  await actualiser();
  redirect("/admin/reseaux?succes=ajout");
}

export async function modifierLien(formData: FormData) {
  const supabase = await verifierAdmin();

  const id = valeur(formData, "id");
  const plateforme = valeur(formData, "plateforme");
  const url = valeur(formData, "url");

  if (!id || !plateforme || !url) {
    redirect("/admin/reseaux?erreur=champs-obligatoires");
  }

  const { error } = await supabase
    .from("liens_sociaux")
    .update({
      plateforme,
      url,
      libelle: valeur(formData, "libelle") || null,
      ordre: nombre(formData, "ordre"),
      visible: formData.get("visible") === "on",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    redirect("/admin/reseaux?erreur=modification");
  }

  await actualiser();
  redirect("/admin/reseaux?succes=modification");
}

export async function supprimerLien(formData: FormData) {
  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) {
    redirect("/admin/reseaux?erreur=suppression");
  }

  const { error } = await supabase
    .from("liens_sociaux")
    .delete()
    .eq("id", id);

  if (error) {
    redirect("/admin/reseaux?erreur=suppression");
  }

  await actualiser();
  redirect("/admin/reseaux?succes=suppression");
}

type LienSocial = {
  id: number;
  plateforme: string;
  url: string;
  libelle: string | null;
  ordre: number;
  visible: boolean;
};

function Champ({
  label,
  name,
  defaultValue = "",
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

export default async function ReseauxPage({
  searchParams,
}: {
  searchParams: Promise<{ succes?: string; erreur?: string }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("liens_sociaux")
    .select("id, plateforme, url, libelle, ordre, visible")
    .order("ordre", { ascending: true });

  const liens = (data ?? []) as LienSocial[];

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Réseaux sociaux et liens
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Gère les liens vers tes réseaux sociaux et tes espaces professionnels.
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
          Impossible de charger les liens : {error.message}
        </p>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter un lien
        </h2>

        <form action={ajouterLien} className="grid gap-4 md:grid-cols-2">
          <Champ label="Plateforme *" name="plateforme" />
          <Champ label="URL complète *" name="url" type="url" />
          <Champ label="Libellé (facultatif)" name="libelle" />
          <Champ label="Ordre d'affichage" name="ordre" type="number" />

          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="visible" defaultChecked />
            Afficher ce lien sur le portfolio
          </label>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 md:col-span-2"
          >
            Ajouter le lien
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Liens enregistrés
          </h2>
          <p className="text-sm text-gray-500">{liens.length} lien(s)</p>
        </div>

        {liens.length === 0 && !error && (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucun lien enregistré pour le moment.
          </p>
        )}

        {liens.map((item) => (
          <article
            key={item.id}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-[#0B1530]">
                {item.plateforme}
              </h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  item.visible
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.visible ? "Visible" : "Masqué"}
              </span>
            </div>

            <form
              action={modifierLien}
              className="grid gap-4 md:grid-cols-2"
            >
              <input type="hidden" name="id" value={item.id} />

              <Champ
                label="Plateforme *"
                name="plateforme"
                defaultValue={item.plateforme}
              />
              <Champ
                label="URL complète *"
                name="url"
                type="url"
                defaultValue={item.url}
              />
              <Champ
                label="Libellé"
                name="libelle"
                defaultValue={item.libelle ?? ""}
              />
              <Champ
                label="Ordre d'affichage"
                name="ordre"
                type="number"
                defaultValue={item.ordre}
              />

              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input
                  type="checkbox"
                  name="visible"
                  defaultChecked={item.visible}
                />
                Afficher sur le portfolio
              </label>

              <button
                type="submit"
                className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Enregistrer les modifications
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#113596] underline"
              >
                Ouvrir le lien
              </a>

              <form action={supprimerLien}>
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  className="text-sm font-medium text-red-600 underline"
                >
                  Supprimer
                </button>
              </form>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
