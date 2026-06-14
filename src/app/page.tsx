import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Values } from "@/components/sections/Values";
import { Contact } from "@/components/sections/Contact";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-slate-50 text-slate-950 transition-colors dark:bg-black dark:text-white">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Values />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
