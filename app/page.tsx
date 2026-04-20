import { Sidebar } from "./components/Sidebar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Highlights } from "./components/Highlights";
import { Gallery } from "./components/Gallery";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { LogoSlider } from "./components/LogoSlider";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-amber-500/30 selection:text-amber-200">
      <Sidebar />
      <Hero />
      <About />
      <Gallery />
      <LogoSlider />
      <Experience />
      <Highlights />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
