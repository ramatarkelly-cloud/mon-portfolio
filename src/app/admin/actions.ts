
"use server";

import { redirect } from "next/navigation";
import { creerClientServeur } from "@/lib/supabase-server";

export async function deconnecterAdmin() {
  const supabase = await creerClientServeur();

  const { error } = await supabase.auth.signOut();

  if (error) {
    redirect("/admin?erreur=deconnexion");
  }

  redirect("/admin/login");
}
