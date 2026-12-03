
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const pageConnexion = pathname === "/admin/login";
  const pageReinitialisation = pathname === "/admin/reinitialiser";

  if (pageConnexion || pageReinitialisation) {
    return NextResponse.next();
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const adminId = process.env.ADMIN_USER_ID;

  if (!url || !cle || !adminId) {
    return NextResponse.redirect(
      new URL("/admin/login?erreur=configuration", request.url)
    );
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, cle, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.id !== adminId) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
