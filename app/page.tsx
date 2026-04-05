import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import Servicios from "@/components/Servicios";
import PorQueRevoque from "@/components/PorQueRevoque";
import Proyectos from "@/components/Proyectos";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <Servicios />
        <PorQueRevoque />
        <Proyectos />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
