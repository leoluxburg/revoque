"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const pillars = [
  {
    icon: "⬡",
    title: "Técnica de obra",
    description:
      "Conocemos los tiempos de ejecución, los espesores correctos y la compatibilidad con otros sistemas constructivos. Hablamos el lenguaje del proyecto.",
  },
  {
    icon: "◎",
    title: "Sin retrabajos",
    description:
      "Entregamos la superficie como fue especificada. Cada trabajo se revisa con nivel laser antes de dar por terminado. Cero correcciones posteriores.",
  },
  {
    icon: "→",
    title: "Cronograma real",
    description:
      "Llegamos cuando dijimos que llegamos y terminamos en el plazo acordado. Sin excusas. Sabemos lo que un retraso en obra le cuesta al contratista.",
  },
];

const values = [
  {
    title: "Precisión sobre velocidad",
    description:
      "Preferimos tomarnos el tiempo necesario para hacerlo bien desde la primera vez. Un acabado mal ejecutado detiene toda la obra.",
  },
  {
    title: "Transparencia total",
    description:
      "Presentamos presupuestos detallados por partida. Si hay una desviación, la comunicamos antes de ejecutar, nunca después.",
  },
  {
    title: "Coordinación proactiva",
    description:
      "Revisamos los planos antes de empezar, no durante. Identificamos conflictos con MEP y estructura antes de que sean un problema.",
  },
  {
    title: "Compromiso con el resultado final",
    description:
      "Nuestro trabajo es visible en cada superficie del proyecto. Eso nos obliga a entregar lo que prometemos, siempre.",
  },
];

const stats = [
  { value: "+25", label: "Años de experiencia" },
  { value: "+20", label: "Proyectos ejecutados" },
  { value: "+100K", label: "m² construidos" },
];

// Brand logo SVGs — inline representations
function LogoUSG() {
  return (
    <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto">
      <rect width="120" height="60" rx="2" fill="#CC0000" />
      <text x="60" y="42" textAnchor="middle" fill="white" fontSize="28" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="2">
        USG
      </text>
    </svg>
  );
}

function LogoKnauf() {
  return (
    <svg viewBox="0 0 140 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto">
      <circle cx="30" cy="30" r="28" fill="#F5A800" />
      <text x="30" y="36" textAnchor="middle" fill="#1A1A1A" fontSize="13" fontWeight="900" fontFamily="Arial, sans-serif" letterSpacing="0.5">
        KNAUF
      </text>
      <text x="90" y="36" textAnchor="middle" fill="#F5A800" fontSize="22" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="1">
        KNAUF
      </text>
    </svg>
  );
}

function LogoGeorgiaPacific() {
  return (
    <svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto">
      <rect width="48" height="60" rx="2" fill="#005A28" />
      <text x="24" y="38" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">
        GP
      </text>
      <text x="104" y="28" textAnchor="middle" fill="#E8E8E8" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.5">
        GEORGIA-
      </text>
      <text x="104" y="44" textAnchor="middle" fill="#E8E8E8" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.5">
        PACIFIC
      </text>
    </svg>
  );
}

function LogoPlaycem() {
  return (
    <svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto">
      <rect x="0" y="10" width="8" height="40" rx="1" fill="#1E5FA8" />
      <rect x="12" y="10" width="8" height="40" rx="1" fill="#1E5FA8" />
      <text x="88" y="38" textAnchor="middle" fill="#E8E8E8" fontSize="22" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="2">
        PLAYCEM
      </text>
    </svg>
  );
}

const brands = [
  { name: "USG", Logo: LogoUSG, description: "Tableros de yeso y compuestos" },
  { name: "KNAUF", Logo: LogoKnauf, description: "Sistemas drywall y perfiles" },
  { name: "Georgia-Pacific", Logo: LogoGeorgiaPacific, description: "Tableros y paneles estructurales" },
  { name: "Playcem", Logo: LogoPlaycem, description: "Sistemas de construcción en seco" },
];

export default function NosotrosPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const pillarsRef = useRef(null);
  const pillarsInView = useInView(pillarsRef, { once: true, margin: "-80px" });
  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });
  const brandsRef = useRef(null);
  const brandsInView = useInView(brandsRef, { once: true, margin: "-80px" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen">

        {/* Hero — full-bleed image background */}
        <div className="bg-grafito relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/projects/PH_BALCONY_0.png"
              alt="PH Balcony — Proyecto INNOVALITE"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-grafito/75" />
            <div className="absolute inset-0 bg-gradient-to-r from-grafito/90 via-grafito/60 to-transparent" />
          </div>
          <div ref={headerRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20 lg:pt-44 lg:pb-28">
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
              Por qué elegirnos
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-yeso font-bold leading-tight max-w-3xl"
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
              }}
            >
              Más de 25 años ejecutando{" "}
              <span style={{ WebkitTextStroke: "1px #B8956A", color: "transparent" }}>
                proyectos que no admiten errores.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-concreto-light text-base max-w-xl leading-relaxed mt-8"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Somos una empresa especializada en sistemas de steel framing (estructura metálica)
              y drywall con experiencia en Estados Unidos y Ciudad de Panamá. Trabajamos con
              constructoras, desarrolladores y arquitectos que exigen precisión, puntualidad y
              un acabado final sin compromisos.
            </motion.p>
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="bg-grafito border-t border-white/5 py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={statsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.2, duration: 0.6 }}
                  className="bg-grafito p-8 lg:p-12 flex flex-col gap-2"
                >
                  <span
                    className="text-arena font-bold leading-none"
                    style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-concreto text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Project gallery strip */}
        <div className="bg-grafito border-t border-white/5">
          <div className="grid grid-cols-3 lg:grid-cols-6 h-32 lg:h-44">
            {[
              { src: "/images/projects/PH_BALCONY_0.png", label: "PH Balcony" },
              { src: "/images/projects/PH_TREBOL_0.png", label: "PH Trebol" },
              { src: "/images/projects/OCEAN_REEF_PH_GARDEN_0.png", label: "Acabados" },
              { src: "/images/projects/CASA_NOSTRA_TRATTORIA_0.png", label: "Interiores" },
              { src: "/images/projects/VENECIA_ALBROOK_MALL_0.png", label: "Comercial" },
              { src: "/images/projects/BODEGA_EL_CRISOLpng.png", label: "Industrial" },
            ].map((item) => (
              <div key={item.label} className="relative overflow-hidden group">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-grafito/50 group-hover:bg-grafito/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-yeso/70 text-[9px] tracking-[0.15em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="bg-yeso py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <div>
                <div className="h-px bg-arena w-8 mb-5" />
                <span className="text-arena text-xs tracking-[0.3em] uppercase block mb-3" style={{ fontFamily: "var(--font-grotesk)" }}>
                  Nuestra historia
                </span>
                <h2
                  className="text-grafito font-bold leading-tight mb-8"
                  style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(1.8rem, 3vw, 2.8rem)" }}
                >
                  Construimos sobre la precisión.
                </h2>
                <div className="flex flex-col gap-5 text-concreto text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  <p>
                    INNOVALITE nació de la convicción de que los acabados en drywall merecen el mismo rigor técnico que cualquier otro sistema. Durante más de 25 años hemos ejecutado proyectos residenciales, comerciales e industriales en todo Panamá y Estados Unidos.
                  </p>
                  <p>
                    Empezamos con proyectos boutique y fuimos creciendo hacia desarrollos de mayor escala. Hoy ejecutamos desde apartamentos modelo hasta torres de más de 100 unidades, siempre con el mismo estándar de calidad.
                  </p>
                  <p>
                    Trabajamos directamente con constructoras generales, desarrolladores inmobiliarios y estudios de arquitectura que no pueden darse el lujo de corregir dos veces el mismo acabado.
                  </p>
                </div>
              </div>

              {/* Image + quote panel */}
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/projects/PH_DORAL_VIEW_6_0.png"
                    alt="PH Doral View"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-grafito/25" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-yeso/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                      PH Doral View · 3,400 m²
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src="/images/projects/PH_LAS_ACACIAS_SUITES_0.png"
                      alt="PH Las Acacias Suites"
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-grafito/25" />
                    <div className="absolute bottom-3 left-3">
                      <span className="text-yeso/50 text-[9px] tracking-[0.15em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                        Las Acacias
                      </span>
                    </div>
                  </div>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src="/images/projects/PH_MIRAFLORES_SUITES_0.png"
                      alt="PH Miraflores Suites"
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-grafito/25" />
                    <div className="absolute bottom-3 left-3">
                      <span className="text-yeso/50 text-[9px] tracking-[0.15em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                        Miraflores
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-grafito px-7 py-6">
                  <p className="text-yeso/60 text-sm italic leading-relaxed mb-4" style={{ fontFamily: "var(--font-inter)" }}>
                    &ldquo;Desde PH Balcony con 15,800 m² hasta proyectos boutique de 6 meses — cada obra se entrega al nivel que fue especificada.&rdquo;
                  </p>
                  <div className="w-6 h-px bg-arena" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div ref={pillarsRef} className="bg-grafito py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-arena/3 blur-[150px] pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-14">
              <motion.div
                initial={{ width: 0 }}
                animate={pillarsInView ? { width: "2rem" } : {}}
                transition={{ duration: 0.6 }}
                className="h-px bg-arena mb-5"
              />
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Nuestros pilares
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-yeso font-bold leading-tight"
                style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Lo que nos diferencia
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={pillarsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 * i + 0.4, duration: 0.6 }}
                  className="group bg-grafito p-8 lg:p-10 flex flex-col gap-6 hover:bg-grafito-light transition-colors duration-500"
                >
                  <span className="text-arena text-2xl leading-none">{pillar.icon}</span>
                  <h3 className="text-yeso font-semibold text-base leading-snug" style={{ fontFamily: "var(--font-grotesk)" }}>
                    {pillar.title}
                  </h3>
                  <p className="text-concreto text-sm leading-relaxed flex-1" style={{ fontFamily: "var(--font-inter)" }}>
                    {pillar.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-white/5">
                    <div className="w-0 h-px bg-arena group-hover:w-full transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Brands */}
        <div ref={brandsRef} className="bg-yeso py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-12">
              <motion.div
                initial={{ width: 0 }}
                animate={brandsInView ? { width: "2rem" } : {}}
                transition={{ duration: 0.6 }}
                className="h-px bg-arena mb-5"
              />
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={brandsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Materiales con los que trabajamos
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={brandsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-grafito font-bold leading-tight"
                style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
              >
                Marcas principales
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-grafito/10">
              {brands.map((brand, i) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={brandsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.3, duration: 0.6 }}
                  className="bg-yeso hover:bg-yeso-dark transition-colors duration-300 p-10 flex flex-col items-center justify-center gap-5 group"
                >
                  <div className="flex items-center justify-center h-12 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                    <brand.Logo />
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-px bg-arena/40 mx-auto mb-3" />
                    <p className="text-concreto/70 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
                      {brand.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div ref={valuesRef} className="bg-grafito py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-14">
              <motion.div
                initial={{ width: 0 }}
                animate={valuesInView ? { width: "2rem" } : {}}
                transition={{ duration: 0.6 }}
                className="h-px bg-arena mb-5"
              />
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Cómo pensamos
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-yeso font-bold leading-tight"
                style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Nuestros valores
              </motion.h2>
            </div>

            <div className="divide-y divide-white/8">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={valuesInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.3, duration: 0.6 }}
                  className="group grid grid-cols-12 gap-4 py-8 hover:bg-grafito-light transition-colors duration-300 px-4 -mx-4"
                >
                  <div className="col-span-1 flex items-start pt-1">
                    <span className="text-arena/40 text-xs tracking-widest group-hover:text-arena transition-colors duration-300" style={{ fontFamily: "var(--font-grotesk)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="col-span-11 lg:col-span-4">
                    <h3 className="text-yeso font-semibold text-base group-hover:text-arena transition-colors duration-300" style={{ fontFamily: "var(--font-grotesk)" }}>
                      {value.title}
                    </h3>
                  </div>
                  <div className="col-span-11 lg:col-span-6 lg:col-start-6">
                    <p className="text-concreto text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-grafito border-t border-white/5 py-20 lg:py-24 relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-arena/4 blur-[100px] pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="text-arena text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "var(--font-grotesk)" }}>
                ¿Trabajamos juntos?
              </p>
              <h3
                className="text-yeso font-bold leading-tight"
                style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
              >
                Tu proyecto merece el acabado correcto.
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 bg-arena text-grafito px-8 py-4 font-semibold tracking-widest uppercase text-sm hover:bg-arena-light transition-all duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Contactar <span>→</span>
              </Link>
              <Link
                href="/proyectos"
                className="inline-flex items-center justify-center gap-2 border border-white/10 text-yeso/70 px-8 py-4 font-semibold tracking-widest uppercase text-sm hover:border-arena hover:text-arena transition-all duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Ver proyectos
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
