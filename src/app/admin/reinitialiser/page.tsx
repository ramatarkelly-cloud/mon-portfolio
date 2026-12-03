
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function ReinitialiserPage() {
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);
  const [verification, setVerification] = useState(true);
  const [lienValide, setLienValide] = useState(false);

  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !cle) return null;

    return createBrowserClient(url, cle);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setErreur("Configuration Supabase introuvable.");
      setVerification(false);
      return;
    }

    const client = supabase;
    let actif = true;

    const params = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(
      window.location.hash.replace(/^#/, "")
    );

    const errorCode =
      params.get("error_code") || hashParams.get("error_code");

    const errorDescription =
      params.get("error_description") ||
      hashParams.get("error_description");

    if (errorCode || errorDescription) {
      setErreur(
        errorDescription
          ? decodeURIComponent(errorDescription.replace(/\+/g, " "))
          : "Le lien de réinitialisation est invalide ou expiré."
      );
      setVerification(false);
      return;
    }

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, session) => {
      if (!actif) return;

      if (event === "PASSWORD_RECOVERY" || session) {
        setLienValide(true);
        setErreur("");
        setVerification(false);
      }
    });

    async function verifierLien() {
      const code = params.get("code");

      if (code) {
        const { error } = await client.auth.exchangeCodeForSession(code);

        if (!actif) return;

        if (error) {
          setErreur(
            "Le lien est invalide ou expiré. Demande un nouveau lien."
          );
          setVerification(false);
          return;
        }

        setLienValide(true);
        setVerification(false);
        return;
      }

      const {
        data: { session },
        error,
      } = await client.auth.getSession();

      if (!actif) return;

      if (session) {
        setLienValide(true);
      } else {
        setErreur(
          error
            ? "Impossible de vérifier le lien."
            : "Le lien est invalide ou expiré. Demande un nouveau lien."
        );
      }

      setVerification(false);
    }

    verifierLien();

    return () => {
      actif = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function modifierMotDePasse(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setMessage("");

    if (motDePasse.length < 8) {
      setErreur("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (motDePasse !== confirmation) {
      setErreur("Les deux mots de passe ne correspondent pas.");
      return;
    }

    const client = supabase;

    if (!client || !lienValide) {
      setErreur("Le lien de réinitialisation n'est pas valide.");
      return;
    }

    setChargement(true);

    const { error } = await client.auth.updateUser({
      password: motDePasse,
    });

    setChargement(false);

    if (error) {
      setErreur(error.message);
      return;
    }

    setMessage("Ton mot de passe a été modifié avec succès.");
    setMotDePasse("");
    setConfirmation("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FB] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-[#0B1530]">
          Réinitialiser le mot de passe
        </h1>

        <p className="mb-6 text-sm text-[#5B6477]">
          Choisis un nouveau mot de passe pour accéder à ton espace
          administrateur.
        </p>

        {verification ? (
          <p className="text-sm text-[#5B6477]">
            Vérification du lien en cours...
          </p>
        ) : lienValide ? (
          <form onSubmit={modifierMotDePasse} className="space-y-4">
            <div>
              <label
                htmlFor="motDePasse"
                className="mb-1 block text-sm font-medium text-[#0B1530]"
              >
                Nouveau mot de passe
              </label>
              <input
                id="motDePasse"
                type="password"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                minLength={8}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596]"
              />
            </div>

            <div>
              <label
                htmlFor="confirmation"
                className="mb-1 block text-sm font-medium text-[#0B1530]"
              >
                Confirmer le mot de passe
              </label>
              <input
                id="confirmation"
                type="password"
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
                minLength={8}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596]"
              />
            </div>

            <button
              type="submit"
              disabled={chargement}
              className="w-full rounded-lg bg-[#113596] px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {chargement ? "Modification..." : "Enregistrer le nouveau mot de passe"}
            </button>
          </form>
        ) : null}

        {erreur && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {erreur}
          </p>
        )}

        {message && (
          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        <a
          href="/admin/login"
          className="mt-6 inline-block text-sm font-medium text-[#113596] hover:underline"
        >
          Retour à la connexion
        </a>
      </section>
    </main>
  );
}
