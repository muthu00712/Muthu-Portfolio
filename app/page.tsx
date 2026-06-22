import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020408] text-[#e2e8f0] relative select-none">
      {/* Background decoration elements */}
      <div className="absolute top-0 inset-x-0 h-[50rem] bg-gradient-to-b from-cyan-500/5 via-blue-500/2 to-transparent pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Body Sections */}
      <div className="space-y-4">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
