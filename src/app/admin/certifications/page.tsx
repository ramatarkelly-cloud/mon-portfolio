
"use server";

import { randomUUID } from "node:crypto";
import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { BoutonSuppressionCertification } from "@/components/admin/bouton-suppression-certification";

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

async function verifierFormation(
  supabase: Awaited<ReturnType<typeof verifierAdmin>>,
  experienceId: number
) {
  const { data, error } = await supabase
    .from("experiences")
    .select("id")
    .eq("id", experienceId)
    .eq("type", "formation")
    .maybeSingle();

  if (error || !data) {
    redirect("/admin/certifications?erreur=formation-invalide");
  }
}

async function televerserPDF(
  supabase: Awaited<ReturnType<typeof verifierAdmin>>,
  formData: FormData
) {
  const fichier = formData.get("fichier");

  if (!(fichier instanceof File) || fichier.size === 0) {
    return null;
  }

  if (fichier.type !== "application/pdf" || fichier.size > 5 * 1024 * 1024) {
    redirect("/admin/certifications?erreur=upload-pdf");
  }

  const chemin = `certifications/${randomUUID()}.pdf`;

  const { error } = await supabase.storage
    .from("portfolio-documents")
    .upload(chemin, fichier, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) {
    console.error("Erreur importation PDF :", error.message);
    redirect("/admin/certifications?erreur=upload-pdf");
  }

  const { data } = supabase.storage
    .from("portfolio-documents")
    .getPublicUrl(chemin);

  return data.publicUrl;
}

async function actualiser() {
  revalidatePath("/admin/certifications");
  revalidatePath("/");
}

export async function ajouterCertification(formData: FormData) {
  const supabase = await verifierAdmin();

  const nom = valeur(formData, "nom");
  const organisme = valeur(formData, "organisme");
  const experienceId = nombre(formData, "experience_id");

  if (!nom || !organisme || experienceId <= 0) {
    redirect("/admin/certifications?erreur=champs-obligatoires");
  }

  await verifierFormation(supabase, experienceId);

  const fichierUrl = await televerserPDF(supabase, formData);

  const { error } = await supabase.from("certifications").insert({
    experience_id: experienceId,
    nom,
    organisme,
    description: valeur(formData, "description") || null,
    date_obtention: valeur(formData, "date_obtention") || null,
    fichier_url: fichierUrl || valeur(formData, "fichier_url") || null,
    lien_verification: valeur(formData, "lien_verification") || null,
    ordre: nombre(formData, "ordre"),
    visible: formData.get("visible") === "on",
  });

  if (error) {
    console.error("Erreur ajout document :", error.message);
    redirect("/admin/certifications?erreur=enregistrement");
  }

  await actualiser();
  redirect("/admin/certifications?succes=ajout");
}

export async function modifierCertification(formData: FormData) {
  const supabase = await verifierAdmin();

  const id = valeur(formData, "id");
  const nom = valeur(formData, "nom");
  const organisme = valeur(formData, "organisme");
  const experienceId = nombre(formData, "experience_id");

  if (!id || !nom || !organisme || experienceId <= 0) {
    redirect("/admin/certifications?erreur=champs-obligatoires");
  }

  await verifierFormation(supabase, experienceId);

  const fichierUrl = await televerserPDF(supabase, formData);

  const { error } = await supabase
    .from("certifications")
    .update({
      experience_id: experienceId,
      nom,
      organisme,
      description: valeur(formData, "description") || null,
      date_obtention: valeur(formData, "date_obtention") || null,
      fichier_url: fichierUrl || valeur(formData, "fichier_url") || null,
      lien_verification: valeur(formData, "lien_verification") || null,
      ordre: nombre(formData, "ordre"),
      visible: formData.get("visible") === "on",
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("Erreur modification document :", error.message);
    redirect("/admin/certifications?erreur=modification");
  }

  await actualiser();
  redirect("/admin/certifications?succes=modification");
}

export async function supprimerCertification(formData: FormData) {
  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) {
    redirect("/admin/certifications?erreur=suppression");
  }

  const { error } = await supabase
    .from("certifications")
    .delete()
    .eq("id", id);

  if (error) {
    redirect("/admin/certifications?erreur=suppression");
  }

  await actualiser();
  redirect("/admin/certifications?succes=suppression");
}

type Certification = {
  id: string;
  experience_id: number | null;
  nom: string;
  organisme: string;
  description: string | null;
  date_obtention: string | null;
  fichier_url: string | null;
  lien_verification: string | null;
  visible: boolean;
  ordre: number;
};

type FormationOption = {
  id: number;
  poste: string;
  organisation: string;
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
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

function SelectionFormation({
  formations,
  defaultValue,
}: {
  formations: FormationOption[];
  defaultValue?: number | null;
}) {
  return (
    <label className="block space-y-1 md:col-span-2">
      <span className="text-sm font-medium text-[#0B1530]">
        Formation concernée *
      </span>
      <select
        name="experience_id"
        required
        defaultValue={defaultValue?.toString() ?? ""}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      >
        <option value="">Choisir une formation</option>
        {formations.map((formation) => (
          <option key={formation.id} value={formation.id}>
            {formation.poste} – {formation.organisation}
          </option>
        ))}
      </select>
    </label>
  );
}

function ChampPDF() {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">
        Importer un document PDF
      </span>
      <input
        type="file"
        name="fichier"
        accept="application/pdf,.pdf"
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
      />
      <span className="text-xs text-gray-500">
        PDF uniquement, 5 Mo maximum. Un nouveau fichier remplacera le lien du document précédent.
      </span>
    </label>
  );
}

export default async function CertificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ succes?: string; erreur?: string }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("certifications")
    .select(
      "id, experience_id, nom, organisme, description, date_obtention, fichier_url, lien_verification, visible, ordre"
    )
    .order("ordre", { ascending: true });

  const { data: formationsData, error: formationsError } = await supabase
    .from("experiences")
    .select("id, poste, organisation")
    .eq("type", "formation")
    .order("ordre", { ascending: true });

  const certifications = (data ?? []) as Certification[];
  const formations = (formationsData ?? []) as FormationOption[];

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Documents et attestations
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Ajoute les attestations et certificats directement aux formations correspondantes.
        </p>
      </header>

      {params.succes && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          Opération effectuée avec succès.
        </p>
      )}

      {params.erreur && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {params.erreur === "upload-pdf"
            ? "Importation impossible. Vérifie que ton fichier est un PDF de 5 Mo maximum et que les autorisations Supabase sont correctes."
            : params.erreur === "formation-invalide"
              ? "La formation sélectionnée est introuvable. Choisis une formation existante."
              : "Une erreur est survenue. Vérifie les champs et réessaie."}
        </p>
      )}

      {formationsError && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Impossible de charger les formations : {formationsError.message}
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Impossible de charger les documents : {error.message}
        </p>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter un document
        </h2>

        <form action={ajouterCertification} encType="multipart/form-data" className="grid gap-4 md:grid-cols-2">
          <SelectionFormation formations={formations} />
          <Champ label="Nom du document *" name="nom" />
          <Champ label="Organisme *" name="organisme" />
          <Champ label="Date d'obtention" name="date_obtention" type="date" />
          <Champ label="Ordre d'affichage" name="ordre" type="number" />

          <label className="block space-y-1 md:col-span-2">
            <span className="text-sm font-medium text-[#0B1530]">Description</span>
            <textarea
              name="description"
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#113596] focus:outline-none"
            />
          </label>

          <ChampPDF />
          <Champ label="Ou lien du document existant" name="fichier_url" />
          <Champ label="Lien de vérification" name="lien_verification" />

          <label className="flex items-center gap-2 text-sm md:col-span-2">
            <input type="checkbox" name="visible" defaultChecked />
            Afficher le lien du document sur le portfolio public
          </label>

          <button
            type="submit"
            disabled={formations.length === 0}
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 md:col-span-2"
          >
            Ajouter le document
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Documents enregistrés
          </h2>
          <p className="text-sm text-gray-500">
            {certifications.length} document(s)
          </p>
        </div>

        {certifications.length === 0 && !error && (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucun document enregistré pour le moment.
          </p>
        )}

        {certifications.map((item) => (
          <article
            key={item.id}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-[#0B1530]">{item.nom}</h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  item.visible
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.visible ? "Visible" : "Masquée"}
              </span>
            </div>

            <form action={modifierCertification} encType="multipart/form-data" className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="id" value={item.id} />

              <SelectionFormation
                formations={formations}
                defaultValue={item.experience_id}
              />
              <Champ label="Nom du document *" name="nom" defaultValue={item.nom} />
              <Champ label="Organisme *" name="organisme" defaultValue={item.organisme} />
              <Champ label="Date d'obtention" name="date_obtention" type="date" defaultValue={item.date_obtention ?? ""} />
              <Champ label="Ordre d'affichage" name="ordre" type="number" defaultValue={item.ordre} />

              <label className="block space-y-1 md:col-span-2">
                <span className="text-sm font-medium text-[#0B1530]">Description</span>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={item.description ?? ""}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#113596] focus:outline-none"
                />
              </label>

              <ChampPDF />
              <Champ label="Lien du document existant" name="fichier_url" defaultValue={item.fichier_url ?? ""} />
              <Champ label="Lien de vérification" name="lien_verification" defaultValue={item.lien_verification ?? ""} />

              <label className="flex items-center gap-2 text-sm md:col-span-2">
                <input type="checkbox" name="visible" defaultChecked={item.visible} />
                Afficher le lien du document sur le portfolio public
              </label>

              <button
                type="submit"
                className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Enregistrer les modifications
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
              {item.fichier_url && (
                <a href={item.fichier_url} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#113596] underline">
                  Voir le document
                </a>
              )}

              {item.lien_verification && (
                <a href={item.lien_verification} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#113596] underline">
                  Vérifier
                </a>
              )}

              <BoutonSuppressionCertification
                id={item.id}
                action={supprimerCertification}
              />
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
