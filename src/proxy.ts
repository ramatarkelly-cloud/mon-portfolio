
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Redirection des anciennes adresses vers l'adresse personnalisée
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const nouvelleUrl = request.nextUrl.clone();
    nouvelleUrl.pathname = pathname.replace(/^\/admin/, "/ramatakelly");

    return NextResponse.redirect(nouvelleUrl);
  }

  const estAdmin =
    pathname === "/ramatakelly" ||
    pathname.startsWith("/ramatakelly/");

  // Correspondance entre l'adresse personnalisée et les routes internes
  const cheminInterne = estAdmin
    ? pathname.replace(/^\/ramatakelly(?=\/|$)/, "/admin") || "/admin"
    : pathname;

  const pageConnexion = cheminInterne === "/admin/login";
  const pageReinitialisation =
    cheminInterne === "/admin/reinitialiser";
  const pageMaintenance = pathname === "/maintenance";

  if (pageMaintenance) {
    return NextResponse.next();
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const adminId = process.env.ADMIN_USER_ID;

  if (estAdmin && !url || estAdmin && !cle || estAdmin && !adminId) {
    return NextResponse.redirect(
      new URL("/ramatakelly/login?erreur=configuration", request.url)
    );
  }

  if (!url || !cle) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = cheminInterne;

  let response = estAdmin
    ? NextResponse.rewrite(destination, { request })
    : NextResponse.next({ request });

  const supabase = createServerClient(url, cle, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = estAdmin
          ? NextResponse.rewrite(destination, { request })
          : NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // Les pages de connexion restent accessibles sans session
  if (estAdmin && (pageConnexion || pageReinitialisation)) {
    return response;
  }

  // Protection de toutes les autres pages administrateur
  if (estAdmin) {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user || user.id !== adminId) {
      return NextResponse.redirect(
        new URL("/ramatakelly/login", request.url)
      );
    }

    return response;
  }

  // Vérification du mode maintenance pour les visiteurs
  const { data, error } = await supabase
    .from("apparence")
    .select("valeur")
    .eq("cle", "maintenance_active")
    .maybeSingle();

  if (!error && data?.valeur === "true") {
    return NextResponse.redirect(
      new URL("/maintenance", request.url)
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
};
