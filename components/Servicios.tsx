"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    number: "01",
    title: "Estructura Metálica",
    subtitle: "Steel Framing",
    description:
      "Instalación de perfiles galvanizados, montantes y canales para particiones y sistemas de tablaroca en proyectos de cualquier escala.",
    detail: "Perfiles 1⅝\" · 2½\" · 3⅝\" · 6\"",
  },
  {
    number: "02",
    title: "Instalación de Drywall",
    subtitle: "Tablaroca",
    description:
      "Colocación de tableros de yeso en paredes, divisiones internas y techos con acabado listo para pintura o textura.",
    detail: "Estándar · Resistente a Humedad · Alta Resistencia",
  },
  {
    number: "03",
    title: "Acabados en Yeso",
    subtitle: "Masillado y Revoque",
    description:
      "Aplicación de masillas, pasta de yeso y compuestos para lograr superficies perfectamente lisas. Tolerancias de nivel de clase profesional.",
    detail: "Nivel 3 · Nivel 4 · Nivel 5",
  },
  {
    number: "04",
    title: "Cielorrasos",
    subtitle: "Plafones y Techos",
    description:
      "Sistemas de cielorraso suspendido y fijo en yeso, tablaroca y materiales compuestos para espacios comerciales y residenciales.",
    detail: "Suspendido · Continuo · Curvo · Acústico",
  },
  {
    number: "05",
    title: "Texturas Especiales",
    subtitle: "Acabados Decorativos",
    description:
      "Proyección y aplicación manual de texturas personalizadas según especificaciones del arquitecto o diseñador de interiores.",
    detail: "Proyectada · Paleta · Rodillo · A medida",
  },
  {
    number: "06",
    title: "Gestión de Dirección de Obra",
    subtitle: "Administración y Control",
    description:
      "Gestión integral del proceso constructivo, incluyendo administración de materiales, coordinación de contratistas y control de calidad en todas las etapas de la obra.",
    detail: "Planificación · Materiales · Control · Entrega",
  },
];

export default function Servicios() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" className="bg-yeso py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div ref={ref} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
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
              Lo que hacemos
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-grafito font-bold leading-tight"
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              Servicios
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-concreto text-base max-w-md leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Ejecutamos todos los sistemas de yeso y drywall que un proyecto
            requiere, desde la estructura hasta el acabado final.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="divide-y divide-grafito/10">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.4, duration: 0.5 }}
              className="group grid grid-cols-12 gap-4 py-7 hover:bg-yeso-dark/60 transition-colors duration-300 px-4 -mx-4 cursor-default"
            >
              {/* Number */}
              <div className="col-span-2 lg:col-span-1 flex items-start pt-1">
                <span
                  className="text-arena/50 text-xs tracking-widest group-hover:text-arena transition-colors duration-300"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  {service.number}
                </span>
              </div>

              {/* Title */}
              <div className="col-span-10 lg:col-span-3 flex flex-col justify-start">
                <h3
                  className="text-grafito font-semibold text-base leading-snug group-hover:text-arena transition-colors duration-300"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  {service.title}
                </h3>
                <span className="text-concreto text-xs mt-0.5">
                  {service.subtitle}
                </span>
              </div>

              {/* Description */}
              <div className="col-span-12 lg:col-span-6 lg:col-start-5 pl-6 lg:pl-0">
                <p
                  className="text-concreto text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {service.description}
                </p>
              </div>

              {/* Detail */}
              <div className="hidden lg:flex col-span-2 items-start justify-end">
                <span
                  className="text-concreto/60 text-[10px] tracking-wider text-right leading-snug group-hover:text-arena/60 transition-colors duration-300"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  {service.detail}
                </span>
              </div>

              {/* Arrow */}
              <div className="hidden lg:flex col-span-12 lg:col-span-1 items-start justify-end pt-1">
                <motion.span
                  className="text-arena/0 group-hover:text-arena transition-all duration-300 text-sm"
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
