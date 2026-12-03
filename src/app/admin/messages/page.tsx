
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { creerClientServeur } from "@/lib/supabase-server";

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

async function modifierMessage(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();

  const id = Number(formData.get("id"));
  const action = String(formData.get("action"));

  if (!Number.isInteger(id) || id <= 0) return;

  if (action === "lu" || action === "non_lu") {
    const { error } = await supabase
      .from("messages")
      .update({ lu: action === "lu" })
      .eq("id", id);

    if (error) throw new Error("Impossible de modifier le statut du message.");
  }

  if (action === "archiver" || action === "desarchiver") {
    const { error } = await supabase
      .from("messages")
      .update({ archive: action === "archiver" })
      .eq("id", id);

    if (error) throw new Error("Impossible de modifier l'archivage.");
  }

  revalidatePath("/admin/messages");
}

async function supprimerMessage(formData: FormData) {
  "use server";

  const supabase = await verifierAdmin();
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  const { error } = await supabase
    .from("messages")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Impossible de supprimer ce message.");

  revalidatePath("/admin/messages");
}

export default async function MessagesPage() {
  const supabase = await verifierAdmin();

  const { data: messages, error } = await supabase
    .from("messages")
    .select("id, nom, email, sujet, contenu, lu, archive, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Impossible de charger les messages.");
  }

  const liste = messages ?? [];
  const nonArchives = liste.filter((message) => !message.archive);
  const archives = liste.filter((message) => message.archive);
  const nonLus = nonArchives.filter((message) => !message.lu);

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          ART KELLY
        </p>
        <h1 className="mt-3 text-3xl font-bold text-foreground">
          Messages reçus
        </h1>
        <p className="mt-2 text-muted-foreground">
          Consulte et organise les demandes envoyées depuis ton portfolio.
        </p>
      </header>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total des messages</p>
          <p className="mt-2 text-2xl font-bold">{liste.length}</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Messages non lus</p>
          <p className="mt-2 text-2xl font-bold">{nonLus.length}</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Messages archivés</p>
          <p className="mt-2 text-2xl font-bold">{archives.length}</p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Boîte de réception
        </h2>

        {nonArchives.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
            Aucun message dans la boîte de réception.
          </div>
        ) : (
          <div className="space-y-4">
            {nonArchives.map((message) => (
              <article
                key={message.id}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">
                        {message.nom}
                      </h3>
                      {!message.lu && (
                        <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                          Nouveau
                        </span>
                      )}
                    </div>

                    <a
                      href={`mailto:${message.email}`}
                      className="mt-1 block text-sm text-primary hover:underline"
                    >
                      {message.email}
                    </a>
                  </div>

                  <time className="text-xs text-muted-foreground">
                    {new Date(message.created_at).toLocaleString("fr-FR", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </time>
                </div>

                {message.sujet && (
                  <p className="mt-4 font-medium text-foreground">
                    {message.sujet}
                  </p>
                )}

                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                  {message.contenu}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  <form action={modifierMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <input
                      type="hidden"
                      name="action"
                      value={message.lu ? "non_lu" : "lu"}
                    />
                    <button className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted">
                      {message.lu ? "Marquer non lu" : "Marquer comme lu"}
                    </button>
                  </form>

                  <form action={modifierMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <input
                      type="hidden"
                      name="action"
                      value="archiver"
                    />
                    <button className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted">
                      Archiver
                    </button>
                  </form>

                  <a
                    href={`mailto:${message.email}`}
                    className="rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground hover:opacity-90"
                  >
                    Répondre
                  </a>

                  <form action={supprimerMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <button className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                      Supprimer
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Archives ({archives.length})
        </h2>

        {archives.length === 0 ? (
          <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            Aucun message archivé.
          </p>
        ) : (
          <div className="space-y-3">
            {archives.map((message) => (
              <article
                key={message.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{message.nom}</h3>
                    <p className="text-sm text-muted-foreground">
                      {message.sujet || "Sans objet"}
                    </p>
                  </div>

                  <time className="text-xs text-muted-foreground">
                    {new Date(message.created_at).toLocaleDateString("fr-FR")}
                  </time>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <form action={modifierMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <input
                      type="hidden"
                      name="action"
                      value="desarchiver"
                    />
                    <button className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted">
                      Restaurer
                    </button>
                  </form>

                  <form action={supprimerMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <button className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                      Supprimer
                    </button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
