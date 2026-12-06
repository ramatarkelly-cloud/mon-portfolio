
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { error: "Informations de connexion invalides." },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !anonKey || !serviceKey) {
      return NextResponse.json(
        { error: "Configuration serveur manquante." },
        { status: 500 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const ipHash = createHash("sha256")
      .update(`${ip}:${email.trim().toLowerCase()}:${serviceKey}`)
      .digest("hex");

    const adminSupabase = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const authSupabase = createClient(url, anonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data: tentative, error: lectureErreur } =
      await adminSupabase
        .from("admin_login_attempts")
        .select("failed_attempts, blocked_until")
        .eq("ip_hash", ipHash)
        .maybeSingle();

    if (lectureErreur) {
      return NextResponse.json(
        { error: "Service de connexion indisponible." },
        { status: 500 }
      );
    }

    const maintenant = Date.now();
    const blocage = tentative?.blocked_until
      ? new Date(tentative.blocked_until).getTime()
      : 0;

    if (blocage > maintenant) {
      const secondes = Math.ceil((blocage - maintenant) / 1000);

      return NextResponse.json(
        {
          error: `Trop de tentatives. Réessaie dans ${Math.ceil(secondes / 60)} minute(s).`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(secondes) },
        }
      );
    }

    const { data, error } =
      await authSupabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

    if (error || !data.session) {
      const tentativesPrecedentes =
        blocage > 0 && blocage <= maintenant
          ? 0
          : tentative?.failed_attempts ?? 0;

      const nombreTentatives = tentativesPrecedentes + 1;

      const blockedUntil =
        nombreTentatives >= 4
          ? new Date(maintenant + 5 * 60 * 1000).toISOString()
          : null;

      const { error: sauvegardeErreur } = await adminSupabase
        .from("admin_login_attempts")
        .upsert(
          {
            ip_hash: ipHash,
            failed_attempts: nombreTentatives,
            blocked_until: blockedUntil,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "ip_hash" }
        );

      if (sauvegardeErreur) {
        return NextResponse.json(
          { error: "Service de connexion indisponible." },
          { status: 500 }
        );
      }

      if (nombreTentatives >= 4) {
        return NextResponse.json(
          { error: "4 tentatives échouées. Connexion bloquée pendant 5 minutes." },
          { status: 429 }
        );
      }

      return NextResponse.json(
        { error: "Adresse e-mail ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    await adminSupabase
      .from("admin_login_attempts")
      .delete()
      .eq("ip_hash", ipHash);

    return NextResponse.json({
      session: data.session,
    });
  } catch {
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la connexion." },
      { status: 500 }
    );
  }
}
