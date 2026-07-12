import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Capabilities from "@/components/Capabilities";
import Philosophy from "@/components/Philosophy";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Shell>
      <main>
        <Hero />
        <Intro />
        <Work />
        <Experience />
        <Capabilities />
        <Philosophy />
        <About />
        <Contact />
      </main>
    </Shell>
  );
}
