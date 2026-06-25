import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Process from "../components/sections/Process";
import WireframeShowcase from "../components/sections/WireframeShowcase";
import Philosophy from "../components/sections/Philosophy";
import Contact from "../components/sections/Contact";

import BackgroundEffects from "../components/BackgroundEffects";

export default function Home() {
  return (
    <>
      <BackgroundEffects />

      <Navbar />

      <main className="relative min-h-screen bg-slate-950">
        <Hero />
        <About />
        <Skills />
        <Process />
        <WireframeShowcase />
        <Philosophy />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
