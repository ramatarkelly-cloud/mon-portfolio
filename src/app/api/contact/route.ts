
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createHmac } from "crypto";
import { creerClientServeur } from "@/lib/supabase-server";

export async function POST(request: Request) {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const cleService = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const secret = process.env.CONTACT_RATE_LIMIT_SECRET;

    if (!url || !cleService || !secret) {
      console.error("Configuration anti-spam manquante.");
      return NextResponse.json(
        { error: "Service temporairement indisponible." },
        { status: 503 }
      );
    }

    const ip =
      request.headers.get("x-real-ip")?.trim() ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

    if (!ip) {
      return NextResponse.json(
        { error: "Impossible de vérifier ta demande." },
        { status: 503 }
      );
    }

    const cleAnonyme = createHmac("sha256", secret)
      .update(ip)
      .digest("hex");

    const supabaseAdmin = createClient(url, cleService, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data: autorise, error: erreurLimite } =
      await supabaseAdmin.rpc("verifier_limite_contact", {
        p_cle: cleAnonyme,
      });

    if (erreurLimite) {
      console.error("Erreur limitation contact :", erreurLimite.message);
      return NextResponse.json(
        { error: "Service temporairement indisponible." },
        { status: 503 }
      );
    }

    if (!autorise) {
      return NextResponse.json(
        { error: "Trop de tentatives. Réessaie dans quelques minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Données invalides." },
        { status: 400 }
      );
    }

    const nom = String(body.nom ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const sujet = String(body.sujet ?? "").trim();
    const contenu = String(body.contenu ?? "").trim();
    const website = String(body.website ?? "").trim();

    if (website) {
      return NextResponse.json({ success: true });
    }

    if (
      nom.length < 2 ||
      nom.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      sujet.length > 150 ||
      contenu.length < 10 ||
      contenu.length > 5000
    ) {
      return NextResponse.json(
        { error: "Vérifie les informations saisies." },
        { status: 400 }
      );
    }

    const supabase = await creerClientServeur();

    const { error } = await supabase.from("messages").insert({
      nom,
      email,
      sujet: sujet || null,
      contenu,
      lu: false,
      archive: false,
    });

    if (error) {
      console.error("Erreur enregistrement message :", error.message);
      return NextResponse.json(
        { error: "Impossible d'envoyer ton message pour le moment." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur API contact :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue. Réessaie plus tard." },
      { status: 500 }
    );
  }
}
