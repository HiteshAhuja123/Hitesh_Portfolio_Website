import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Freelance from "@/components/Freelance";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main id="main-content" className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Freelance />
      <Experience />
      <Contact />
    </main>
  );
}
