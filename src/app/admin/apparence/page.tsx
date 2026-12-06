
import { creerClientServeur } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const CLES_MAINTENANCE = [
  "maintenance_active",
  "maintenance_titre",
  "maintenance_message",
];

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

function valeur(formData: FormData, nom: string) {
  return String(formData.get(nom) ?? "").trim();
}

async function actualiser() {
  revalidatePath("/admin/apparence");
  revalidatePath("/");
  revalidatePath("/maintenance");
}

async function enregistrerValeur(
  supabase: Awaited<ReturnType<typeof creerClientServeur>>,
  cle: string,
  contenu: string,
  description: string
) {
  const { data, error } = await supabase
    .from("apparence")
    .select("id")
    .eq("cle", cle)
    .order("id", { ascending: true })
    .limit(1);

  if (error) throw error;

  const existant = data?.[0];

  if (existant) {
    const { error: erreurModification } = await supabase
      .from("apparence")
      .update({
        valeur: contenu,
        description,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existant.id);

    if (erreurModification) throw erreurModification;
  } else {
    const { error: erreurAjout } = await supabase
      .from("apparence")
      .insert({
        cle,
        valeur: contenu,
        description,
      });

    if (erreurAjout) throw erreurAjout;
  }
}

export async function enregistrerMaintenance(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const active = formData.get("maintenance_active") === "on";
  const titre =
    valeur(formData, "maintenance_titre") || "Site en maintenance";
  const message =
    valeur(formData, "maintenance_message") ||
    "Notre portfolio est momentanément indisponible pour une mise à jour. Nous serons bientôt de retour.";

  try {
    await enregistrerValeur(
      supabase,
      "maintenance_active",
      active ? "true" : "false",
      "Activation ou désactivation du mode maintenance"
    );

    await enregistrerValeur(
      supabase,
      "maintenance_titre",
      titre,
      "Titre affiché sur la page de maintenance"
    );

    await enregistrerValeur(
      supabase,
      "maintenance_message",
      message,
      "Message affiché aux visiteurs pendant la maintenance"
    );
  } catch {
    redirect("/admin/apparence?erreur=maintenance");
  }

  await actualiser();
  redirect("/admin/apparence?succes=maintenance");
}

export async function ajouterParametre(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const cle = valeur(formData, "cle");

  if (!cle || CLES_MAINTENANCE.includes(cle)) {
    redirect("/admin/apparence?erreur=champs-obligatoires");
  }

  const { error } = await supabase.from("apparence").insert({
    cle,
    valeur: valeur(formData, "valeur") || null,
    description: valeur(formData, "description") || null,
  });

  if (error) redirect("/admin/apparence?erreur=ajout");

  await actualiser();
  redirect("/admin/apparence?succes=ajout");
}

export async function modifierParametre(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");
  const cle = valeur(formData, "cle");

  if (!id || !cle || CLES_MAINTENANCE.includes(cle)) {
    redirect("/admin/apparence?erreur=champs-obligatoires");
  }

  const { error } = await supabase
    .from("apparence")
    .update({
      cle,
      valeur: valeur(formData, "valeur") || null,
      description: valeur(formData, "description") || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) redirect("/admin/apparence?erreur=modification");

  await actualiser();
  redirect("/admin/apparence?succes=modification");
}

export async function supprimerParametre(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = valeur(formData, "id");

  if (!id) redirect("/admin/apparence?erreur=suppression");

  const { error } = await supabase
    .from("apparence")
    .delete()
    .eq("id", id);

  if (error) redirect("/admin/apparence?erreur=suppression");

  await actualiser();
  redirect("/admin/apparence?succes=suppression");
}

type ParametreApparence = {
  id: number;
  cle: string;
  valeur: string | null;
  description: string | null;
};

function Champ({
  label,
  name,
  defaultValue = "",
}: {
  label: string;
  name: string;
  defaultValue?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-[#0B1530]">{label}</span>
      <input
        type="text"
        name={name}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
      />
    </label>
  );
}

export default async function ApparencePage({
  searchParams,
}: {
  searchParams: Promise<{ succes?: string; erreur?: string }>;
}) {
  const supabase = await verifierAdmin();
  const params = await searchParams;

  const { data, error } = await supabase
    .from("apparence")
    .select("id, cle, valeur, description")
    .order("id", { ascending: true });

  const parametres = (data ?? []) as ParametreApparence[];

  const maintenance = Object.fromEntries(
    parametres
      .filter((item) => CLES_MAINTENANCE.includes(item.cle))
      .map((item) => [item.cle, item.valeur])
  );

  const autresParametres = parametres.filter(
    (item) => !CLES_MAINTENANCE.includes(item.cle)
  );

  const maintenanceActive = maintenance.maintenance_active === "true";

  return (
    <main className="space-y-8 p-4 md:p-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F76706]">
          Administration
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#0B1530]">
          Apparence du portfolio
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Gère les paramètres visuels et les valeurs de personnalisation du site.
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
          Impossible de charger les paramètres : {error.message}
        </p>
      )}

      <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Mode maintenance
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Désactive temporairement l'accès public au portfolio pendant une mise à jour.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              maintenanceActive
                ? "bg-orange-100 text-orange-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {maintenanceActive ? "Maintenance activée" : "Site accessible"}
          </span>
        </div>

        <form action={enregistrerMaintenance} className="space-y-5">
          <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
            <input
              type="checkbox"
              name="maintenance_active"
              defaultChecked={maintenanceActive}
              className="h-5 w-5 accent-[#113596]"
            />
            <span className="text-sm font-medium text-[#0B1530]">
              Activer le mode maintenance
            </span>
          </label>

          <Champ
            label="Titre affiché aux visiteurs"
            name="maintenance_titre"
            defaultValue={maintenance.maintenance_titre ?? "Site en maintenance"}
          />

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#0B1530]">
              Message affiché aux visiteurs
            </span>
            <textarea
              name="maintenance_message"
              rows={4}
              defaultValue={
                maintenance.maintenance_message ??
                "Notre portfolio est momentanément indisponible pour une mise à jour. Nous serons bientôt de retour."
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#113596]"
            />
          </label>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Enregistrer les paramètres de maintenance
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#0B1530]">
          Ajouter un paramètre
        </h2>

        <form action={ajouterParametre} className="grid gap-4 md:grid-cols-2">
          <Champ label="Clé du paramètre *" name="cle" />
          <Champ label="Valeur" name="valeur" />
          <div className="md:col-span-2">
            <Champ label="Description" name="description" />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[#113596] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 md:col-span-2"
          >
            Ajouter le paramètre
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0B1530]">
            Paramètres enregistrés
          </h2>
          <p className="text-sm text-gray-500">
            {autresParametres.length} paramètre(s)
          </p>
        </div>

        {autresParametres.length === 0 && !error && (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            Aucun paramètre enregistré pour le moment.
          </p>
        )}

        {autresParametres.map((item) => (
          <article
            key={item.id}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <h3 className="font-semibold text-[#0B1530]">{item.cle}</h3>

            <form
              action={modifierParametre}
              className="grid gap-4 md:grid-cols-2"
            >
              <input type="hidden" name="id" value={item.id} />

              <Champ
                label="Clé du paramètre *"
                name="cle"
                defaultValue={item.cle}
              />
              <Champ
                label="Valeur"
                name="valeur"
                defaultValue={item.valeur ?? ""}
              />

              <div className="md:col-span-2">
                <Champ
                  label="Description"
                  name="description"
                  defaultValue={item.description ?? ""}
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-[#113596] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Enregistrer les modifications
              </button>
            </form>

            <form action={supprimerParametre}>
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                className="text-sm font-medium text-red-600 underline"
              >
                Supprimer ce paramètre
              </button>
            </form>
          </article>
        ))}
      </section>
    </main>
  );
}
