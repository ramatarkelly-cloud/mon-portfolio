
"use client";

import { useState, type FormEvent } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";

export default function ParametresPage() {
  const router = useRouter();

  const [ancienMotDePasse, setAncienMotDePasse] = useState("");
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  async function changerMotDePasse(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setErreur("");

    if (!url || !cle) {
      setErreur("Configuration Supabase introuvable.");
      return;
    }

    if (nouveauMotDePasse.length < 8) {
      setErreur("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (nouveauMotDePasse !== confirmation) {
      setErreur("Les deux nouveaux mots de passe ne correspondent pas.");
      return;
    }

    setChargement(true);

    try {
      const supabase = createBrowserClient(url, cle);

      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user?.email) {
        setErreur("Session introuvable. Reconnecte-toi.");
        return;
      }

      const { error: verificationError } =
        await supabase.auth.signInWithPassword({
          email: user.email,
          password: ancienMotDePasse,
        });

      if (verificationError) {
        setErreur("L'ancien mot de passe est incorrect.");
        return;
      }

      const { error: changementError } =
        await supabase.auth.updateUser({
          password: nouveauMotDePasse,
        });

      if (changementError) {
        setErreur("Impossible de modifier le mot de passe. Réessaie.");
        return;
      }

      setAncienMotDePasse("");
      setNouveauMotDePasse("");
      setConfirmation("");
      setMessage("Ton mot de passe a été modifié avec succès.");
    } catch {
      setErreur("Une erreur est survenue. Réessaie plus tard.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#F76706]">
          ART KELLY
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[#113596]">
          Paramètres du compte
        </h1>
        <p className="mt-2 text-sm text-[#5B6477]">
          Modifie le mot de passe de ton espace administrateur.
        </p>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold text-[#113596]">
          Changer le mot de passe
        </h2>

        <form onSubmit={changerMotDePasse} className="space-y-5">
          <div>
            <label htmlFor="ancien" className="mb-2 block text-sm font-medium text-[#0B1530]">
              Mot de passe actuel
            </label>
            <input
              id="ancien"
              type="password"
              autoComplete="current-password"
              required
              value={ancienMotDePasse}
              onChange={(e) => setAncienMotDePasse(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596]"
            />
          </div>

          <div>
            <label htmlFor="nouveau" className="mb-2 block text-sm font-medium text-[#0B1530]">
              Nouveau mot de passe
            </label>
            <input
              id="nouveau"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={nouveauMotDePasse}
              onChange={(e) => setNouveauMotDePasse(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596]"
            />
          </div>

          <div>
            <label htmlFor="confirmation" className="mb-2 block text-sm font-medium text-[#0B1530]">
              Confirmer le nouveau mot de passe
            </label>
            <input
              id="confirmation"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596]"
            />
          </div>

          {erreur && (
            <p role="alert" className="text-sm text-red-600">
              {erreur}
            </p>
          )}

          {message && (
            <p role="status" className="text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={chargement}
            className="rounded-full bg-[#113596] px-6 py-3 font-semibold text-white transition hover:bg-[#0B2875] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {chargement ? "Modification en cours..." : "Modifier le mot de passe"}
          </button>
        </form>
      </section>

      <button
        type="button"
        onClick={() => router.back()}
        className="mt-6 text-sm font-medium text-[#113596] hover:underline"
      >
        ← Retour
      </button>
    </main>
  );
}
