"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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

export default function PorQueRevoque() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="bg-grafito py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-arena/3 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="mb-16 lg:mb-20">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "2rem" } : {}}
            transition={{ duration: 0.6 }}
            className="h-px bg-arena mb-5"
          />
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Por qué elegirnos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-yeso font-bold leading-tight max-w-xl"
            style={{
              fontFamily: "var(--font-grotesk)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            Más de 25 años ejecutando{" "}
            <span
              style={{
                WebkitTextStroke: "1px #B8956A",
                color: "transparent",
              }}
            >
              proyectos que no admiten errores.
            </span>
          </motion.h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i + 0.4, duration: 0.6 }}
              className="group bg-grafito p-8 lg:p-10 flex flex-col gap-6 hover:bg-grafito-light transition-colors duration-500"
            >
              <span
                className="text-arena text-2xl leading-none"
                aria-hidden="true"
              >
                {pillar.icon}
              </span>
              <h3
                className="text-yeso font-semibold text-base leading-snug"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                {pillar.title}
              </h3>
              <p
                className="text-concreto text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {pillar.description}
              </p>
              <div className="mt-auto pt-4 border-t border-white/5">
                <div
                  className="w-0 h-px bg-arena group-hover:w-full transition-all duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 pt-12 border-t border-white/8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <p
            className="text-yeso/60 text-lg italic max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            &ldquo;Desde PH Balcony con 15.800 m² hasta proyectos boutique de 6 meses — cada obra se entrega al nivel que fue especificada. Sin excepciones.&rdquo;
          </p>
          <a
            href="#contacto"
            className="flex-shrink-0 inline-flex items-center gap-3 text-arena text-sm font-semibold tracking-widest uppercase hover:gap-5 transition-all duration-300"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Trabajemos juntos <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
