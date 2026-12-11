import Hero from "@/components/Hero";
import About from "@/components/About";
import Trusted from "@/components/Trusted";
import HowWeHelp from "@/components/HowWeHelp";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Works from "@/components/Works";
import Stats from "@/components/Stats";
import Teams from "@/components/Teams";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import StartCta from "@/components/StartCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Trusted />
      <Services />
      <Works />
      <HowWeHelp />
      <Process />
      <Stats />
      <Teams />
      <Testimonials />
      <Faq />
      <StartCta />
      <Footer />
    </main>
  );
}
