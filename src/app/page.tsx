
import { Navbar } from "@/components/public/navbar";
import { Hero } from "@/components/public/hero";
import { IdentitesVisuelles } from "@/components/public/identites-visuelles";
import { About } from "@/components/public/about";
import { Skills } from "@/components/public/skills";
import { Projects } from "@/components/public/projects";
import { Experiences } from "@/components/public/experiences";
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
          photo_url={profil.photo_url}
          cv_url={profil.cv_url}
        />

        <IdentitesVisuelles />
        <About />
        <Skills />
        <Projects />
        <Experiences />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
