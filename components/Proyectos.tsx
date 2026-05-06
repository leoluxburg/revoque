"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { homeProjects, type Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.08 * index + 0.3, duration: 0.6 }}
      className="group relative overflow-hidden bg-grafito cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`relative overflow-hidden ${project.featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes={project.featured ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
        />
        <div className="absolute inset-0 bg-grafito/40 group-hover:bg-grafito/60 transition-colors duration-500" />

        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span
            className="text-arena/80 text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            {project.type}
          </span>
        </div>

        <div className="absolute top-5 right-5">
          <span
            className="text-yeso/20 text-5xl font-bold leading-none"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-end justify-between">
            <div>
              <h3
                className="text-yeso font-bold leading-tight mb-1"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: project.featured ? "clamp(1.5rem, 3vw, 2rem)" : "1.1rem",
                }}
              >
                {project.name}
              </h3>
              {project.location && (
                <p className="text-concreto-light text-xs tracking-wide">{project.location}</p>
              )}
            </div>
            {(project.size || project.units) && (
              <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-4">
                {project.size && (
                  <span className="text-arena font-bold text-sm" style={{ fontFamily: "var(--font-grotesk)" }}>
                    {project.size}
                  </span>
                )}
                {project.units && (
                  <span className="text-concreto-light text-xs">{project.units}</span>
                )}
              </div>
            )}
          </div>

          <motion.div
            initial={false}
            animate={{ height: hovered ? "auto" : 0, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap gap-2">
              {project.scope.map((item) => (
                <span
                  key={item}
                  className="text-yeso/70 text-[10px] border border-white/10 px-2.5 py-1 tracking-wide"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {item}
                </span>
              ))}
              {project.duration !== "—" && (
                <span
                  className="text-arena text-[10px] border border-arena/30 px-2.5 py-1 tracking-widest uppercase ml-auto"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  {project.duration}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Proyectos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featured = homeProjects[0];
  const rest = homeProjects.slice(1);

  return (
    <section id="proyectos" className="bg-grafito py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div ref={ref} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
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
              Trayectoria
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-yeso font-bold leading-tight"
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              Proyectos Ejecutados
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="flex gap-8"
          >
            {[
              { v: "+25", l: "Años de experiencia" },
              { v: "+100", l: "Proyectos" },
              { v: "+100K", l: "m² construidos" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col">
                <span className="text-arena text-2xl font-bold" style={{ fontFamily: "var(--font-grotesk)" }}>{s.v}</span>
                <span className="text-concreto text-xs tracking-widest uppercase">{s.l}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Featured project — full width */}
        <div className="mb-3">
          <ProjectCard project={featured} index={0} isInView={isInView} />
        </div>

        {/* Grid 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          {rest.slice(0, 2).map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i + 1} isInView={isInView} />
          ))}
        </div>

        {/* Grid 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {rest.slice(2, 5).map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i + 3} isInView={isInView} />
          ))}
        </div>

        {/* Ver más */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-10 pt-8 border-t border-white/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <p className="text-concreto-light text-sm" style={{ fontFamily: "var(--font-inter)" }}>
            ¿Tu proyecto podría ser el siguiente?
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 text-yeso/60 font-semibold text-sm tracking-widest uppercase hover:text-yeso hover:gap-4 transition-all duration-300 border border-white/10 px-5 py-2.5"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              Ver todos los proyectos <span>→</span>
            </Link>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 text-arena font-semibold text-sm tracking-widest uppercase hover:gap-4 transition-all duration-300"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              Hablemos <span>→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
