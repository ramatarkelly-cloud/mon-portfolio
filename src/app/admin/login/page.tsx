
"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");
  const [chargement, setChargement] = useState(false);
  const [envoiRecuperation, setEnvoiRecuperation] = useState(false);

  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !cle) return null;

    return createBrowserClient(url, cle);
  }, []);

  async function seConnecter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setMessage("");

    if (!supabase) {
      setErreur("Configuration Supabase introuvable.");
      return;
    }

    setChargement(true);

    try {
      const reponse = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password: motDePasse,
        }),
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        setErreur(resultat.error || "Connexion impossible.");
        setChargement(false);
        return;
      }

      if (!resultat.session) {
        setErreur("Session de connexion introuvable.");
        setChargement(false);
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: resultat.session.access_token,
        refresh_token: resultat.session.refresh_token,
      });

      if (error) {
        setErreur("Impossible d'ouvrir la session.");
        setChargement(false);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setErreur("Impossible de contacter le serveur.");
      setChargement(false);
    }
  }

  async function motDePasseOublie() {
    setErreur("");
    setMessage("");

    if (!email.trim()) {
      setErreur("Saisis ton adresse e-mail avant de demander un lien.");
      return;
    }

    if (!supabase) {
      setErreur("Configuration Supabase introuvable.");
      return;
    }

    setEnvoiRecuperation(true);

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/admin/reinitialiser`,
      }
    );

    setEnvoiRecuperation(false);

    if (error) {
      setErreur("Impossible d'envoyer le lien de récupération.");
      return;
    }

    setMessage(
      "Un lien de réinitialisation vient d'être envoyé. Vérifie ta boîte mail."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FB] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            ART KELLY
          </p>

          <h1 className="text-2xl font-bold text-[#0B1530]">
            Espace administrateur
          </h1>

          <p className="mt-2 text-sm text-[#5B6477]">
            Connecte-toi pour gérer ton portfolio.
          </p>
        </div>

        <form onSubmit={seConnecter} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#0B1530]">
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ton adresse e-mail"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-[#0B1530] outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/20"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#0B1530]">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              placeholder="Ton mot de passe"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-[#0B1530] outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/20"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={motDePasseOublie}
              disabled={envoiRecuperation}
              className="text-sm font-medium text-[#113596] hover:underline disabled:opacity-60"
            >
              {envoiRecuperation
                ? "Envoi en cours..."
                : "Mot de passe oublié ?"}
            </button>
          </div>

          {erreur && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {erreur}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={chargement}
            className="w-full rounded-lg bg-[#113596] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#0B2875] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {chargement ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-[#5B6477]">
          Accès réservé à l'administratrice du portfolio.
        </p>
      </div>
    </main>
  );
}
