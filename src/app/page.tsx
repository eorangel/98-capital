import BrandBackdrop from "@/components/BrandBackdrop";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BrandBackdrop />
      <Navbar />
      <main className="relative">
        <Hero />
        <Stats />
        <Services />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
