import { Navbar } from "@/components/public/navbar";
import { Hero } from "@/components/public/hero";
import { Footer } from "@/components/public/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
      </main>
      <Footer />
    </>
  );
}