
"use client";

import { useEffect, useState } from "react";
import { creerClientPublic } from "@/lib/supabase";

type LienSocial = {
  id: number;
  plateforme: string;
  url: string;
  libelle: string | null;
  ordre: number;
};

export function Contact() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [sujet, setSujet] = useState("");
  const [contenu, setContenu] = useState("");
  const [website, setWebsite] = useState("");
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState("");
  const [succes, setSucces] = useState(false);

  const [liensSociaux, setLiensSociaux] = useState<LienSocial[]>([]);

  useEffect(() => {
    async function chargerLiensSociaux() {
      const supabase = creerClientPublic();
      if (!supabase) return;

      const { data, error } = await supabase
        .from("liens_sociaux")
        .select("id, plateforme, url, libelle, ordre")
        .eq("visible", true)
        .order("ordre", { ascending: true });

      if (!error && data) {
        setLiensSociaux(data as LienSocial[]);
      }
    }

    chargerLiensSociaux();
  }, []);

  async function envoyerMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSucces(false);
    setChargement(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, email, sujet, contenu, website }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Impossible d'envoyer le message.");
        return;
      }

      setSucces(true);
      setMessage("Merci ! Ton message a bien été envoyé.");
      setNom("");
      setEmail("");
      setSujet("");
      setContenu("");
      setWebsite("");
    } catch {
      setMessage("Une erreur est survenue. Vérifie ta connexion et réessaie.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <section id="contact" className="bg-[#F4F6FB] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F76706]">
            Restons en contact
          </p>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#113596] md:text-4xl">
            Vous avez un projet ou une opportunité ?
          </h2>

          <p className="mb-10 leading-7 text-[#5B6477]">
            Je serais ravie d’échanger avec vous autour de vos projets en
            marketing, communication, développement commercial et gestion
            de projets digitaux.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <form
            onSubmit={envoyerMessage}
            className="rounded-2xl border border-[#113596]/10 bg-white p-8 shadow-sm"
          >
            <h3 className="mb-6 text-xl font-semibold text-[#113596]">
              Envoyer un message
            </h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="nom" className="mb-2 block text-sm font-medium text-[#0B1530]">
                  Nom complet *
                </label>
                <input
                  id="nom"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/10"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#0B1530]">
                  Adresse e-mail *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/10"
                  placeholder="vous@exemple.com"
                />
              </div>

              <div>
                <label htmlFor="sujet" className="mb-2 block text-sm font-medium text-[#0B1530]">
                  Objet
                </label>
                <input
                  id="sujet"
                  type="text"
                  maxLength={150}
                  value={sujet}
                  onChange={(e) => setSujet(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/10"
                  placeholder="Objet de votre message"
                />
              </div>

              <div>
                <label htmlFor="contenu" className="mb-2 block text-sm font-medium text-[#0B1530]">
                  Votre message *
                </label>
                <textarea
                  id="contenu"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  value={contenu}
                  onChange={(e) => setContenu(e.target.value)}
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#113596] focus:ring-2 focus:ring-[#113596]/10"
                  placeholder="Écrivez votre message ici..."
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Site web</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${succes ? "text-green-700" : "text-red-600"}`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={chargement}
                className="w-full rounded-full bg-[#113596] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0B2875] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {chargement ? "Envoi en cours..." : "Envoyer le message"}
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#113596]/10 bg-white p-8 text-center">
              <h3 className="mb-3 text-lg font-semibold text-[#113596]">
                Par e-mail
              </h3>

              <p className="mb-6 break-all text-[#5B6477]">
                ramatakelly4@gmail.com
              </p>

              <a
                href="mailto:ramatakelly4@gmail.com"
                className="inline-flex rounded-full bg-[#113596] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0B2875]"
              >
                Envoyer un e-mail
              </a>
            </div>

            <div className="rounded-2xl border border-[#113596]/10 bg-white p-8 text-center">
              <h3 className="mb-3 text-lg font-semibold text-[#113596]">
                Par téléphone / WhatsApp
              </h3>

              <p className="mb-6 text-[#5B6477]">
                +221 78 413 68 88
              </p>

              <a
                href="https://wa.me/221784136888"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#F76706] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#D95400]"
              >
                Me contacter sur WhatsApp
              </a>
            </div>

            {liensSociaux.length > 0 && (
              <div className="rounded-2xl border border-[#113596]/10 bg-white p-8">
                <h3 className="mb-5 text-center text-lg font-semibold text-[#113596]">
                  Retrouvez-moi sur les réseaux
                </h3>

                <div className="flex flex-wrap justify-center gap-3">
                  {liensSociaux.map((lien) => (
                    <a
                      key={lien.id}
                      href={lien.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visiter mon profil ${lien.plateforme}`}
                      className="rounded-full border border-[#113596]/20 px-5 py-2.5 text-sm font-semibold text-[#113596] transition-colors hover:bg-[#113596] hover:text-white"
                    >
                      {lien.libelle || lien.plateforme}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
