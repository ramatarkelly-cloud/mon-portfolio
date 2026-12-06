
"use server";

import { randomUUID } from "node:crypto";
import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BoutonSuppressionProjet } from "@/components/admin/bouton-suppression-projet";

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

function outilsDepuisTexte(texte: string) {
  return texte.split(",").map((outil) => outil.trim()).filter(Boolean);
}

async function televerserImage(
  supabase: Awaited<ReturnType<typeof verifierAdmin>>,
  formData: FormData
) {
  const fichier = formData.get("image");

  if (!(fichier instanceof File) || fichier.size === 0) {
    return null;
  }

  const formatsAutorises = ["image/jpeg", "image/png", "image/webp"];

  if (!formatsAutorises.includes(fichier.type) || fichier.size > 2 * 1024 * 1024) {
    redirect("/admin/projets?erreur=upload-image");
  }

  const extension = fichier.type === "image/png"
    ? "png"
    : fichier.type === "image/webp"
      ? "webp"
      : "jpg";

  const chemin = `projets/${randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from("portfolio-public")
    .upload(chemin, fichier, {
      contentType: fichier.type,
      upsert: false,
    });

  if (error) {
    console.error("Erreur d'importation de l'image :", error.message);
    redirect("/admin/projets?erreur=upload-image");
  }

  const { data } = supabase.storage
    .from("portfolio-public")
    .getPublicUrl(chemin);

  return data.publicUrl;
}

function donneesProjet(formData: FormData) {
  return {
    titre: valeur(formData, "titre"),
    slug: valeur(formData, "slug"),
    description: valeur(formData, "description") || null,
    categorie: valeur(formData, "categorie") || null,
    image_url: valeur(formData, "image_url") || null,
    outils: outilsDepuisTexte(valeur(formData, "outils")),
    lien_demo: valeur(formData, "lien_demo") || null,
    lien_code: valeur(formData, "lien_code") || null,
    ordre: Number.parseInt(valeur(formData, "ordre"), 10) || 0,
    publie: formData.get("publie") === "on",
    updated_at: new Date().toISOString(),
  };
}

async function actualiser() {
  revalidatePath("/admin/projets");
  revalidatePath("/");
}

export async function ajouterProjet(formData: FormData) {
  const supabase = await verifierAdmin();
  const donnees = donneesProjet(formData);

  if (!donnees.titre || !donnees.slug) {
    redirect("/admin/projets?erreur=champs-obligatoires");
  }

  const imageUrl = await televerserImage(supabase, formData);
  if (imageUrl) donnees.image_url = imageUrl;

  const { error } = await supabase.from("projets").insert(donnees);

  if (error) {
    console.error("Erreur ajout projet :", error.message);
    redirect("/admin/projets?erreur=ajout");
  }

  await actualiser();
  redirect("/admin/projets?succes=ajout");
}

export async function modifierProjet(formData: FormData) {
  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");
  const donnees = donneesProjet(formData);

  if (!id || !donnees.titre || !donnees.slug) {
    redirect("/admin/projets?erreur=champs-obligatoires");
  }

  const imageUrl = await televerserImage(supabase, formData);

  if (imageUrl) {
    donnees.image_url = imageUrl;
  } else if (!donnees.image_url) {
    donnees.image_url = null;
  }

  const { error } = await supabase
    .from("projets")
    .update(donnees)
    .eq("id", id);

  if (error) {
    console.error("Erreur modification projet :", error.message);
    redirect("/admin/projets?erreur=modification");
  }

  await actualiser();
  redirect("/admin/projets?succes=modification");
}

export async function supprimerProjet(formData: FormData) {
  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) {
    redirect("/admin/projets?erreur=suppression");
  }

  const { error } = await supabase
    .from("projets")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Erreur suppression projet :", error.message);
    redirect("/admin/projets?erreur=suppression");
  }

  await actualiser();
  redirect("/admin/projets?succes=suppression");
}

type Projet = {
  id: number;
  titre: string;
  slug: string;
  description: string | null;
  categorie: string | null;
  image_url: string | null;
  outils: string[] | null;
  lien_demo: string | null;
  lien_code: string | null;
  ordre: number;
  publie: boolean;
};

function Champ({
  label,
  name,
  defaultValue = "",
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

function ChampImage() {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">
        Importer une image
      </span>
      <input
        type="file"
        name="image"
        accept="image/jpeg,image/png,image/webp"
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
      />
      <span className="text-xs text-gray-500">
        Formats acceptés : JPG, PNG et WebP. Taille maximale : 2 Mo.
      </span>
    </label>
  );
}

function ChampDescription({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <label className="block space-y-1 md:col-span-2">
      <span className="text-sm font-medium text-[#0B1530]">Description</span>
      <textarea
        name="description"
        rows={3}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#113596] focus:outline-none"
      />
    </label>
  );
}

function ChampOutils({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">Outils utilisés</span>
      <input
        type="text"
        name="outils"
        defaultValue={defaultValue}
        placeholder="Canva, Photoshop, CapCut"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#113596] focus:outline-none"
      />
      <span className="text-xs text-gray-500">
        Sépare les outils par des virgules.
      </span>
    </label>
  );
}

export default async function ProjetsPage({
  searchParams,
}: {
  searchParams: Promise<{ succes?: string; erreur?: string }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("projets")
    .select(
      "id, titre, slug, description, categorie, image_url, outils, lien_demo, lien_code, ordre, publie"
    )
    .order("ordre", { ascending: true });

  const projets = (data ?? []) as Projet[];

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Gestion des projets
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Ajoute et organise les réalisations présentées dans ton portfolio.
        </p>
      </header>

      {params.succes && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          Opération effectuée avec succès.
        </p>
      )}

      {params.erreur && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {params.erreur === "upload-image"
            ? "Importation impossible. Formats acceptés : JPG, PNG et WebP. Taille maximale : 2 Mo."
            : "Une erreur est survenue. Vérifie les champs et réessaie."}
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Impossible de charger les projets. Réessaie plus tard.
        </p>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter un projet
        </h2>

        <form action={ajouterProjet} className="grid gap-4 md:grid-cols-2">
          <Champ label="Titre *" name="titre" required />
          <Champ label="Slug *" name="slug" required />
          <Champ label="Catégorie" name="categorie" />
          <Champ label="Ordre d'affichage" name="ordre" type="number" />
          <ChampDescription />
          <Champ label="URL de l'image (facultatif)" name="image_url" />
          <ChampImage />
          <ChampOutils />
          <Champ label="Lien de démonstration" name="lien_demo" />
          <Champ label="Lien du code source" name="lien_code" />

          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="publie" defaultChecked />
            Publier ce projet sur le portfolio
          </label>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 md:col-span-2"
          >
            Ajouter le projet
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Projets enregistrés
          </h2>
          <p className="text-sm text-gray-500">{projets.length} projet(s)</p>
        </div>

        {projets.length === 0 && !error && (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucun projet enregistré pour le moment.
          </p>
        )}

        {projets.map((item) => (
          <article
            key={item.id}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-[#0B1530]">{item.titre}</h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  item.publie
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.publie ? "Publié" : "Brouillon"}
              </span>
            </div>

            <form action={modifierProjet} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={item.id} />

              <Champ label="Titre *" name="titre" defaultValue={item.titre} required />
              <Champ label="Slug *" name="slug" defaultValue={item.slug} required />
              <Champ label="Catégorie" name="categorie" defaultValue={item.categorie ?? ""} />
              <Champ label="Ordre d'affichage" name="ordre" type="number" defaultValue={item.ordre} />
              <ChampDescription defaultValue={item.description ?? ""} />
              <Champ label="URL de l'image" name="image_url" defaultValue={item.image_url ?? ""} />
              <ChampImage />
              <ChampOutils defaultValue={(item.outils ?? []).join(", ")} />
              <Champ label="Lien de démonstration" name="lien_demo" defaultValue={item.lien_demo ?? ""} />
              <Champ label="Lien du code source" name="lien_code" defaultValue={item.lien_code ?? ""} />

              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input type="checkbox" name="publie" defaultChecked={item.publie} />
                Publier ce projet sur le portfolio
              </label>

              <button
                type="submit"
                className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Enregistrer les modifications
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
              {item.image_url && (
                <a
                  href={item.image_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-[#113596] underline"
                >
                  Voir l'image actuelle
                </a>
              )}

              <BoutonSuppressionProjet
                id={item.id}
                action={supprimerProjet}
              />
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
