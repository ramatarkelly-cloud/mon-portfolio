
import { Navbar } from "@/components/public/navbar";
import { Hero } from "@/components/public/hero";
import { About } from "@/components/public/about";
import { Skills } from "@/components/public/skills";
import { Projects } from "@/components/public/projects";
import { Experiences } from "@/components/public/experiences";
import { IdentitesVisuelles } from "@/components/public/identites-visuelles";
import { Education } from "@/components/public/education";
import { Certifications } from "@/components/public/certifications";
import { Contact } from "@/components/public/contact";
import { Footer } from "@/components/public/footer";
import { lireProfil } from "@/lib/profil";

export const dynamic = "force-dynamic";

export default async function Home() {
  const profil = await lireProfil();

  return (
    <>
      <Navbar />

      <main className="pt-16">
        <Hero
          nom={profil.nom}
          titre={profil.titre}
          accroche={profil.accroche}
          statut_professionnel={profil.statut_professionnel}
          photo_url={profil.photo_url}
          cv_url={profil.cv_url}
        />

        <About />
        <Skills />
        <Experiences />
        <Projects />
        <IdentitesVisuelles />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
