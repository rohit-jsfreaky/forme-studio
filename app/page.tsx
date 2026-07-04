import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import PullQuote from "@/components/PullQuote";
import Studio from "@/components/Studio";
import Services from "@/components/Services";
import Press from "@/components/Press";
import Process from "@/components/Process";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <PullQuote />
        <Studio />
        <Services />
        <Press />
        <Process />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
