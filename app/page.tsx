import ChatWidget from "@/components/ChatWidget";
import Header from "@/components/Header";
import BuildSequence from "@/components/BuildSequence";
import WhoIAm from "@/components/WhoIAm";
import SaparGoShowcase from "@/components/SaparGoShowcase";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <BuildSequence />
      <WhoIAm />
      <SaparGoShowcase />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
