
import { creerClientServeur } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function MaintenancePage() {
  const supabase = await creerClientServeur();

  const { data } = await supabase
    .from("apparence")
    .select("cle, valeur")
    .in("cle", [
      "maintenance_titre",
      "maintenance_message",
    ]);

  const parametres = Object.fromEntries(
    (data ?? []).map((item) => [item.cle, item.valeur])
  );

  const titre =
    parametres.maintenance_titre || "Site en maintenance";

  const message =
    parametres.maintenance_message ||
    "Notre portfolio est momentanément indisponible pour une mise à jour. Nous serons bientôt de retour.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FB] px-6 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm md:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
          ⚙️
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F76706]">
          ART KELLY
        </p>

        <h1 className="mt-4 text-3xl font-bold text-[#0B1530]">
          {titre}
        </h1>

        <p className="mt-4 text-base leading-7 text-[#5B6477]">
          {message}
        </p>

        <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#113596]" />

        <p className="mt-6 text-sm text-gray-400">
          Merci pour votre patience.
        </p>
      </section>
    </main>
  );
}
