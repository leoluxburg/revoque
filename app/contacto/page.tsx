"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const faqs = [
  {
    q: "¿En qué zonas de Panamá trabajan?",
    a: "Tenemos cobertura nacional. Hemos ejecutado proyectos en Ciudad de Panamá, Chorrera, Colón y el interior del país. El costo de movilización se incluye en el presupuesto.",
  },
  {
    q: "¿Cuánto tiempo tarda un presupuesto?",
    a: "Con planos en mano entregamos un presupuesto detallado en 48–72 horas. Para proyectos sin planos, coordinamos una visita técnica primero.",
  },
  {
    q: "¿Trabajan con constructoras generales?",
    a: "Sí, es nuestro perfil principal. Trabajamos como subcontratistas especializados dentro de proyectos de constructoras generales, desarrolladores y propietarios directos.",
  },
  {
    q: "¿Qué necesito para pedir una cotización?",
    a: "Con los planos arquitectónicos y una descripción del nivel de acabado requerido es suficiente. Si tienes especificaciones técnicas del proyecto, inclúyelas también.",
  },
  {
    q: "¿Tienen garantía sobre su trabajo?",
    a: "Sí. Ofrecemos garantía sobre mano de obra y materiales. Cualquier defecto derivado de nuestra ejecución lo corregimos sin costo adicional.",
  },
  {
    q: "¿Cuál es el tamaño mínimo de proyecto?",
    a: "No tenemos un mínimo establecido. Evaluamos cada proyecto por su complejidad técnica y logística, no por el tamaño.",
  },
];

const contactMethods = [
  {
    icon: "◎",
    label: "WhatsApp",
    value: "+507 6672-8688",
    action: "https://wa.me/50766728688?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20con%20INNOVALIGHT",
    cta: "Escribir ahora",
    isExternal: true,
  },
  {
    icon: "@",
    label: "Correo electrónico",
    value: "contacto@innovalightpanama.com",
    action: "mailto:contacto@innovalightpanama.com",
    cta: "Enviar correo",
    isExternal: false,
  },
];

function FaqItem({ q, a, index, isInView }: { q: string; a: string; index: number; isInView: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.07 * index + 0.3, duration: 0.5 }}
      className="border-t border-grafito/10"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
      >
        <span
          className="text-grafito font-medium text-sm group-hover:text-arena transition-colors duration-300 leading-snug"
          style={{ fontFamily: "var(--font-grotesk)" }}
        >
          {q}
        </span>
        <span
          className="text-arena text-lg flex-shrink-0 mt-0.5 transition-transform duration-300"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p
          className="text-concreto text-sm leading-relaxed pb-6 max-w-2xl"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {a}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function ContactoPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const methodsRef = useRef(null);
  const methodsInView = useInView(methodsRef, { once: true, margin: "-80px" });
  const faqRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("contacto@innovalightpanama.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen">

        {/* Hero — split layout with image */}
        <div className="bg-grafito relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] lg:min-h-[580px]">

            {/* Text side */}
            <div ref={headerRef} className="relative z-10 flex flex-col justify-end px-6 lg:px-12 pt-32 pb-16 lg:pt-44 lg:pb-20">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={headerInView ? { opacity: 1, x: 0 } : {}}
                className="mb-8"
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-concreto text-xs tracking-[0.2em] uppercase hover:text-arena transition-colors duration-300"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  <span>←</span> Inicio
                </Link>
              </motion.div>

              <motion.div
                initial={{ width: 0 }}
                animate={headerInView ? { width: "2rem" } : {}}
                transition={{ duration: 0.6 }}
                className="h-px bg-arena mb-5"
              />
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Hablemos
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="text-yeso font-bold leading-tight mb-6"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                }}
              >
                ¿Tienes un proyecto?
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-concreto-light text-base max-w-sm leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Contáctanos por WhatsApp o correo. Respondemos en menos de 24 horas con una propuesta inicial.
              </motion.p>
            </div>

            {/* Image side — 2×2 grid of project photos */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative hidden lg:grid grid-cols-2 grid-rows-2"
            >
              {[
                { src: "/images/projects/PH_BALCONY_0.png", alt: "PH Balcony" },
                { src: "/images/projects/OCEAN_REEF_PH_GARDEN_0.png", alt: "Acabados interiores" },
                { src: "/images/projects/CASA_NOSTRA_TRATTORIA_0.png", alt: "Diseño interior" },
                { src: "/images/projects/VENECIA_ALBROOK_MALL_0.png", alt: "Venecia" },
              ].map((img) => (
                <div key={img.alt} className="relative overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute inset-0 bg-grafito/40" />
                </div>
              ))}
            </motion.div>

          </div>
        </div>

        {/* Contact methods + Primary CTA */}
        <div ref={methodsRef} className="bg-grafito border-t border-white/5 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Primary WhatsApp CTA */}
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={methodsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
                  className="text-concreto text-xs tracking-[0.3em] uppercase mb-6"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  Canal preferido
                </motion.p>
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={methodsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  href="https://wa.me/50766728688?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20con%20INNOVALIGHT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 bg-arena hover:bg-arena-light text-grafito p-8 font-semibold tracking-widest uppercase text-sm transition-all duration-300 mb-4 w-full"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <div className="flex flex-col items-start">
                    <span className="text-lg font-bold leading-tight">Escribir por WhatsApp</span>
                    <span className="text-grafito/60 text-[10px] tracking-wider normal-case font-normal mt-0.5">+507 6509-4788 · Respuesta en minutos</span>
                  </div>
                  <span className="ml-auto group-hover:translate-x-1 transition-transform duration-300 text-lg">→</span>
                </motion.a>

                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={methodsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  href="mailto:contacto@innovalightpanama.com"
                  className="group flex items-center gap-5 border border-white/10 hover:border-arena/40 text-yeso/70 hover:text-yeso p-6 text-sm transition-all duration-300 w-full"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  <span className="text-arena/60 text-base flex-shrink-0">@</span>
                  <div className="flex flex-col items-start">
                    <span className="font-semibold tracking-widest uppercase text-xs">Correo electrónico</span>
                    <span className="text-concreto-light text-xs mt-0.5 font-normal normal-case tracking-normal" style={{ fontFamily: "var(--font-inter)" }}>
                      contacto@innovalightpanama.com
                    </span>
                  </div>
                  <button
                    onClick={(e) => { e.preventDefault(); handleCopyEmail(); }}
                    className="ml-auto text-[10px] tracking-widest uppercase text-arena/50 hover:text-arena transition-colors"
                  >
                    {copied ? "Copiado ✓" : "Copiar"}
                  </button>
                </motion.a>
              </div>

              {/* Contact info + scope */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={methodsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="flex flex-col gap-8"
              >
                <div>
                  <p className="text-concreto text-xs tracking-[0.3em] uppercase mb-5" style={{ fontFamily: "var(--font-grotesk)" }}>
                    Dónde estamos
                  </p>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                      <span className="text-arena/60 text-xs w-4 flex-shrink-0 mt-0.5">◎</span>
                      <p className="text-yeso/80 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                        Cobertura nacional — atendemos proyectos en todo el país
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/8 pt-8">
                  <p className="text-concreto text-xs tracking-[0.3em] uppercase mb-5" style={{ fontFamily: "var(--font-grotesk)" }}>
                    Con quién trabajamos
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Constructoras generales", "Desarrolladores", "Arquitectos", "Propietarios directos", "Diseñadores de interiores"].map((tag) => (
                      <span
                        key={tag}
                        className="text-concreto text-[10px] border border-white/10 px-3 py-1.5 tracking-wide"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/8 pt-8">
                  <p className="text-concreto text-xs tracking-[0.3em] uppercase mb-5" style={{ fontFamily: "var(--font-grotesk)" }}>
                    Servicios que cotizamos
                  </p>
                  <div className="flex flex-col gap-2">
                    {[
                      "Estructura metálica (steel framing)",
                      "Instalación de drywall / tablaroca",
                      "Acabados en yeso (niveles 3–5)",
                      "Cielorrasos suspendidos y fijos",
                      "Texturas especiales y acabados decorativos",
                    ].map((svc) => (
                      <div key={svc} className="flex items-center gap-2">
                        <span className="text-arena text-[10px]">→</span>
                        <span className="text-concreto text-xs" style={{ fontFamily: "var(--font-inter)" }}>{svc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* FAQ — with side image */}
        <div ref={faqRef} className="bg-yeso py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              {/* FAQ content */}
              <div className="lg:col-span-7">
                <div className="mb-14">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={faqInView ? { width: "2rem" } : {}}
                    transition={{ duration: 0.6 }}
                    className="h-px bg-arena mb-5"
                  />
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={faqInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                    className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                    style={{ fontFamily: "var(--font-grotesk)" }}
                  >
                    Preguntas frecuentes
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={faqInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-grafito font-bold leading-tight"
                    style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(2rem, 4vw, 3rem)" }}
                  >
                    Preguntas frecuentes
                  </motion.h2>
                </div>

                <div>
                  {faqs.map((faq, i) => (
                    <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} isInView={faqInView} />
                  ))}
                  <div className="border-t border-grafito/10" />
                </div>
              </div>

              {/* Sticky project images */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={faqInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/projects/PH_TREBOL_0.png"
                    alt="PH Trebol"
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                  <div className="absolute inset-0 bg-grafito/20" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-yeso/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                      PH Trebol · Juan Díaz
                    </span>
                  </div>
                </div>
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src="/images/projects/PH_VILLA_LUCRE_0.png"
                    alt="PH Villa Lucre"
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                  <div className="absolute inset-0 bg-grafito/20" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-yeso/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                      PH Villa Lucre · Panamá
                    </span>
                  </div>
                </div>
                <Link
                  href="/proyectos"
                  className="text-arena text-xs tracking-[0.2em] uppercase hover:gap-3 flex items-center gap-2 transition-all duration-300 pt-2"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  Ver todos los proyectos <span>→</span>
                </Link>
              </motion.div>

            </div>
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="bg-grafito py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <p
              className="text-yeso/60 text-base italic max-w-lg leading-relaxed"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              &ldquo;Trabajamos con constructoras, arquitectos y desarrolladores que no pueden darse el lujo de corregir dos veces el mismo acabado.&rdquo;
            </p>
            <div className="flex gap-4">
              <Link
                href="/proyectos"
                className="inline-flex items-center gap-2 border border-white/10 text-concreto-light px-6 py-3 text-xs font-semibold tracking-widest uppercase hover:border-arena hover:text-arena transition-all duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Ver proyectos
              </Link>
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 border border-white/10 text-concreto-light px-6 py-3 text-xs font-semibold tracking-widest uppercase hover:border-arena hover:text-arena transition-all duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Nuestros servicios
              </Link>
            </div>
          </div>
        </div>

      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
