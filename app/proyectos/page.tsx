"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { panamaProjects, usaProjects, type Project } from "@/lib/projects";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.05 * (index % 6) + 0.1, duration: 0.6 }}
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
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-grafito/40 group-hover:bg-grafito/60 transition-colors duration-500" />

        <div className="absolute top-5 left-5">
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
                className="text-yeso font-bold leading-tight mb-1 text-lg"
                style={{ fontFamily: "var(--font-grotesk)" }}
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

function SectionHeader({ eyebrow, title, delay = 0 }: { eyebrow: string; title: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-12">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: "2rem" } : {}}
        transition={{ duration: 0.6, delay }}
        className="h-px bg-arena mb-5"
      />
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: delay + 0.2 }}
        className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
        style={{ fontFamily: "var(--font-grotesk)" }}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: delay + 0.3, duration: 0.6 }}
        className="text-yeso font-bold leading-tight"
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "clamp(1.75rem, 4vw, 3rem)",
        }}
      >
        {title}
      </motion.h2>
    </div>
  );
}

export default function ProyectosPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const panamaFeatured = panamaProjects[0];
  const panamaRest = panamaProjects.slice(1);

  return (
    <>
      <Navbar />
      <main className="bg-grafito min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 lg:pt-40 lg:pb-32">

          {/* Page Header */}
          <div ref={headerRef} className="mb-20">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-concreto text-xs tracking-[0.2em] uppercase hover:text-arena transition-colors duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                <span>←</span> Volver al inicio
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
              Portafolio completo
            </motion.span>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-yeso font-bold leading-tight"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                }}
              >
                Nuestros Proyectos
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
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
          </div>

          {/* ── PANAMÁ ── */}
          <SectionHeader eyebrow="Panamá" title="Algunos Proyectos en Panamá" />

          {/* Featured Panama */}
          <div className="mb-3">
            <ProjectCard project={panamaFeatured} index={0} />
          </div>

          {/* 2-col */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            {panamaRest.slice(0, 2).map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i + 1} />
            ))}
          </div>

          {/* 3-col */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            {panamaRest.slice(2, 5).map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i + 3} />
            ))}
          </div>

          {/* 2-col last Panama */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {panamaRest.slice(5).map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i + 6} />
            ))}
          </div>

          {/* ── USA ── */}
          <div className="mt-24">
            <SectionHeader
              eyebrow="Estados Unidos"
              title="Algunos proyectos en Estados Unidos"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {usaProjects.map((p, i) => (
                <ProjectCard key={p.name} project={p} index={i} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 pt-8 border-t border-white/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-concreto-light text-sm" style={{ fontFamily: "var(--font-inter)" }}>
              ¿Tu proyecto podría ser el siguiente?
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 text-arena font-semibold text-sm tracking-widest uppercase hover:gap-4 transition-all duration-300"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              Hablemos <span>→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
