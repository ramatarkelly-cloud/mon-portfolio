
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { creerClientServeur } from "@/lib/supabase-server";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const metadataParDefaut: Metadata = {
    title: "ART KELLY | Ramata Kelly",
    description:
      "Référente digitale | Marketing, communication et développement commercial.",
  };

  try {
    const supabase = await creerClientServeur();

    const { data, error } = await supabase
      .from("seo")
      .select("titre, description, mots_cles, image_partage")
      .eq("page", "Accueil")
      .maybeSingle();

    if (error || !data) return metadataParDefaut;

    return {
      title: data.titre || metadataParDefaut.title,
      description: data.description || metadataParDefaut.description,
      keywords: data.mots_cles
        ? data.mots_cles.split(",").map((mot: string) => mot.trim())
        : undefined,
      openGraph: {
        title: data.titre || metadataParDefaut.title,
        description: data.description || metadataParDefaut.description,
        images: data.image_partage ? [data.image_partage] : undefined,
        type: "website",
        locale: "fr_SN",
      },
    };
  } catch {
    return metadataParDefaut;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
