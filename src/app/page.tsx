import { IntroLoader } from "@/components/IntroLoader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Philosophy } from "@/components/Philosophy";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { VisualBreak } from "@/components/VisualBreak";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#252821]">
      <IntroLoader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Services />
        <Projects />
        <Process />
        <VisualBreak />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
