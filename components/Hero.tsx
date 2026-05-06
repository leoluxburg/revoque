"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

const stats = [
  { value: "+25", label: "Años de experiencia" },
  { value: "+100", label: "Proyectos ejecutados" },
  { value: "+100K", label: "m² construidos" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-grafito grid-pattern flex flex-col justify-center overflow-hidden">

      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      >
        <source src="/intro-banner.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-grafito/40 pointer-events-none" />

      {/* Ambient light top right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-arena/5 blur-[120px] pointer-events-none" />
      {/* Ambient light bottom left */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-arena/4 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">

        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 mb-8"
        >
          <span className="block w-8 h-px bg-arena" />
          <span
            className="text-arena text-xs tracking-[0.3em] uppercase"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Especialistas en Estructuras Livianas
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-yeso font-bold leading-none tracking-tight"
            style={{
              fontFamily: "var(--font-grotesk)",
              fontSize: "clamp(3rem, 8vw, 7rem)",
            }}
          >
            El acabado
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-bold leading-none tracking-tight"
            style={{
              fontFamily: "var(--font-grotesk)",
              fontSize: "clamp(3rem, 8vw, 7rem)",
              WebkitTextStroke: "1px #B8956A",
              color: "transparent",
            }}
          >
            que define la obra.
          </motion.h1>
        </div>

        {/* Description */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-concreto-light text-lg max-w-xl leading-relaxed mb-12"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Estructura metálica, drywall y acabados en yeso para proyectos
          comerciales y residenciales en Panamá. Trabajamos con constructoras,
          arquitectos y desarrolladores.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-4 mb-20"
        >
          <a
            href="https://wa.me/50766728688?text=Hola%2C%20estoy%20interesado%20en%20sus%20servicios"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 bg-arena hover:bg-arena-light text-grafito font-semibold tracking-widest uppercase text-sm transition-all duration-300"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Cotizar por WhatsApp
          </a>
          <a
            href="#servicios"
            className="px-8 py-4 border border-yeso/20 hover:border-arena text-yeso hover:text-arena text-sm font-semibold tracking-widest uppercase transition-all duration-300"
            style={{ fontFamily: "var(--font-grotesk)" }}
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-8 pt-8 border-t border-white/8"
        >
          {stats.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-1">
              <span
                className="text-arena text-2xl font-bold"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                {stat.value}
              </span>
              <span className="text-concreto text-xs tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-concreto text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-arena/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
