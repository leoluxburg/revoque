"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const services = [
  {
    number: "01",
    title: "Estructura Metálica",
    subtitle: "Steel Framing",
    icon: "⬡",
    image: "/images/projects/steelframing.png",
    imageCaption: "Steel framing — Estructura metálica galvanizada",
    description:
      "El steel framing es el corazón de cada instalación de drywall. Ejecutamos la fabricación e instalación de toda la estructura metálica con perfiles galvanizados calibre 20, 18 y 16, asegurando que cada montante, canal y perfil quede a plomo, nivel y alineado — condición indispensable para un acabado final perfecto.",
    specs: [
      { label: "Perfiles disponibles", value: "1⅝\" · 2½\" · 3⅝\" · 6\"" },
      { label: "Calibres", value: "Calibre 20 · 18 · 16" },
      { label: "Aplicaciones", value: "Particiones · Fachadas · Muros cortina" },
      { label: "Normas", value: "ASTM C645 · ASTM C754" },
    ],
    features: [
      "Muros divisorios interiores de simple y doble capa",
      "Fachadas con sistema liviano (EIFS / lluvia de viento)",
      "Shafts y ductos de instalaciones",
      "Estructuras para cielorrasos suspendidos",
      "Tabiques con aislamiento acústico o térmico",
      "Estructuras curvas y formas especiales",
    ],
  },
  {
    number: "02",
    title: "Instalación de Drywall",
    subtitle: "Tablaroca",
    icon: "◻",
    image: "/images/projects/PH_RIO_ALTO_0.png",
    imageCaption: "PH Rio Alto — 12 apartamentos, Río Abajo",
    description:
      "Instalamos tableros de yeso sobre estructura metálica o directamente sobre sustratos existentes (adhesivo directo). Cada placa se coloca con los traslapos y tornilleado correctos según el sistema especificado, garantizando la resistencia al fuego, acústica y a la humedad exigida en cada espacio.",
    specs: [
      { label: "Tipos de tablero", value: "Estándar · Resistente Humedad · Alta Resistencia · Acústico" },
      { label: "Espesores", value: "½\" · ⅝\" · ¾\"" },
      { label: "Sistemas", value: "Simple capa · Doble capa · Triple capa" },
      { label: "Normas", value: "ASTM C1396 · ASTM C840" },
    ],
    features: [
      "Paredes de simple y doble capa para mayor resistencia al fuego",
      "Tablero resistente a la humedad para baños y cocinas",
      "Sistemas de alta resistencia para áreas de impacto",
      "Instalación sobre estructura existente (adhesivo directo)",
      "Aplicaciones acústicas para salas de reunión y auditorios",
      "Tablaroca en bóvedas, arcos y geometrías especiales",
    ],
  },
  {
    number: "03",
    title: "Acabados en Yeso",
    subtitle: "Masillado y Revoque",
    icon: "◎",
    image: "/images/projects/yeso.png",
    imageCaption: "Acabados en yeso — Masillado nivel 5",
    description:
      "El acabado es donde se define la calidad de la obra. Ejecutamos desde la primera capa de relleno hasta el acabado nivel 5 para pinturas de alta especificación. Seleccionamos el compuesto exacto — base, secado rápido, ultraligero o de acabado — según el nivel requerido y el sistema de pintura que se aplicará.",
    specs: [
      { label: "Niveles de acabado", value: "Nivel 3 · Nivel 4 · Nivel 5" },
      { label: "Compuestos", value: "Base · Ultraligero · Secado rápido · Acabado" },
      { label: "Aplicación", value: "Manual · Mecánica (spray)" },
      { label: "Tolerancias", value: "±1.5 mm en 3 metros (nivel 5)" },
    ],
    features: [
      "Nivel 3: acabado estándar para pintura con rodillo",
      "Nivel 4: listo para pintura de brillo bajo o semi-brillo",
      "Nivel 5: capa skim completa para esmalte y pinturas críticas",
      "Relleno y masillado de juntas, tornillos y esquinas",
      "Aplicación mecánica con airless para grandes superficies",
      "Control de planicidad con regla y luz rasante",
    ],
  },
  {
    number: "04",
    title: "Cielorrasos",
    subtitle: "Plafones y Techos",
    icon: "◈",
    image: "/images/projects/ceiling.png",
    imageCaption: "Cielorrasos — Suspendido y continuo",
    description:
      "Los cielorrasos son uno de los elementos que más define la percepción visual de un espacio. Ejecutamos desde el sistema de suspensión hasta el acabado final, coordinando con los sistemas MEP para que luminarias, rejillas de A/C y sprinklers queden perfectamente integrados al diseño.",
    specs: [
      { label: "Sistemas", value: "Suspendido · Continuo · Directo" },
      { label: "Materiales", value: "Drywall · Yeso · Fibra mineral · Metálico" },
      { label: "Formas", value: "Plano · Curvo · Bóvedas · Nichos · Drops" },
      { label: "Coordina con", value: "Iluminación · A/C · Incendios · Plomería" },
    ],
    features: [
      "Cielorraso suspendido con estructura metálica y tablero de yeso",
      "Sistema T-Bar con tabletas de fibra mineral",
      "Cielorraso continuo adherido (sin suspensión)",
      "Bóvedas, arcos y formas curvas en yeso",
      "Drops y nichos perimetrales para iluminación indirecta",
      "Coordina con planos MEP para pases e instalaciones",
    ],
  },
];

const process = [
  { step: "01", title: "Revisión de planos", desc: "Analizamos los planos arquitectónicos y MEP para coordinar interferencias antes de iniciar." },
  { step: "02", title: "Presupuesto detallado", desc: "Entregamos un desglose por partida con cantidades, materiales y mano de obra. Sin sorpresas." },
  { step: "03", title: "Trazado y replanteo", desc: "Marcamos en piso y techo la posición exacta de todos los muros antes de instalar." },
  { step: "04", title: "Estructura metálica", desc: "Instalamos montantes y canales aplomados y nivelados según el replanteo aprobado." },
  { step: "05", title: "Instalación de tableros", desc: "Colocamos el drywall con la configuración especificada, coordinando pases de instalaciones." },
  { step: "06", title: "Masillado y acabado", desc: "Aplicamos el nivel de acabado requerido, con inspección final de planicidad." },
];

function ServiceBlock({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="border-t border-grafito/10 pt-14 pb-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

        {/* Left — identity */}
        <div className="lg:col-span-4">
          <div className="flex items-start gap-4 mb-6">
            <span className="text-arena/30 text-6xl font-bold leading-none" style={{ fontFamily: "var(--font-grotesk)" }}>
              {service.number}
            </span>
          </div>
          <div className="mb-3 text-arena text-2xl">{service.icon}</div>
          <h2 className="text-grafito font-bold text-2xl leading-tight mb-1" style={{ fontFamily: "var(--font-grotesk)" }}>
            {service.title}
          </h2>
          <p className="text-concreto text-sm mb-6">{service.subtitle}</p>
          <p className="text-concreto text-sm leading-relaxed mb-8" style={{ fontFamily: "var(--font-inter)" }}>
            {service.description}
          </p>

          {/* Specs */}
          <div className="flex flex-col gap-3">
            {service.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5">
                <span className="text-concreto/60 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                  {spec.label}
                </span>
                <span className="text-grafito text-xs font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — image + features */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* Project image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative aspect-[16/7] overflow-hidden group"
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-grafito/20" />
            <div className="absolute bottom-4 left-4">
              <span
                className="text-yeso/60 text-[10px] tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                {service.imageCaption}
              </span>
            </div>
          </motion.div>

          {/* Features grid */}
          <div>
            <p className="text-concreto/60 text-[10px] tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "var(--font-grotesk)" }}>
              Alcance del servicio
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-grafito/8">
              {service.features.map((feat, i) => (
                <motion.div
                  key={feat}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.05 * i + 0.4, duration: 0.5 }}
                  className="bg-yeso p-5 group hover:bg-yeso-dark transition-colors duration-300"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-arena text-xs mt-0.5 flex-shrink-0">→</span>
                    <p className="text-grafito/80 text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                      {feat}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function ServiciosPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: "-80px" });

  return (
    <>
      <Navbar />
      <main className="bg-yeso min-h-screen">

        {/* Hero — split with image */}
        <div className="bg-grafito relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] lg:min-h-[600px]">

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
                Lo que hacemos
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-yeso font-bold leading-tight mb-6"
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                }}
              >
                Servicios
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-concreto-light text-base max-w-md leading-relaxed"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Ejecutamos todos los sistemas de paredes livianas que un proyecto requiere, desde la estructura metálica hasta el acabado final listo para pintura.
              </motion.p>

              {/* Service count pills */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-2 mt-8"
              >
                {services.map((s) => (
                  <span
                    key={s.number}
                    className="text-concreto/50 text-[10px] border border-white/10 px-3 py-1 tracking-wide"
                    style={{ fontFamily: "var(--font-grotesk)" }}
                  >
                    {s.number} {s.title}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Image side */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative hidden lg:block"
            >
              <Image
                src="/images/projects/PH_BALCONY_0.png"
                alt="PH Balcony — Proyecto referencia INNOVALIGHT"
                fill
                className="object-cover"
                sizes="50vw"
                priority
              />
              <div className="absolute inset-0 bg-grafito/50" />
              {/* Decorative label */}
              <div className="absolute bottom-8 right-8">
                <span className="text-yeso/40 text-[10px] tracking-[0.25em] uppercase" style={{ fontFamily: "var(--font-grotesk)" }}>
                  PH Balcony · 15,800 m²
                </span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Services list */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          {services.map((service, i) => (
            <ServiceBlock key={service.number} service={service} index={i} />
          ))}
        </div>

        {/* Process — with flanking image */}
        <div className="bg-grafito py-24 lg:py-32">
          <div ref={processRef} className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              {/* Process steps */}
              <div className="lg:col-span-8">
                <div className="mb-14">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={processInView ? { width: "2rem" } : {}}
                    transition={{ duration: 0.6 }}
                    className="h-px bg-arena mb-5"
                  />
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={processInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                    className="text-arena text-xs tracking-[0.3em] uppercase block mb-3"
                    style={{ fontFamily: "var(--font-grotesk)" }}
                  >
                    Cómo trabajamos
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={processInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-yeso font-bold leading-tight"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                    }}
                  >
                    Proceso de ejecución
                  </motion.h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5">
                  {process.map((step, i) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, y: 30 }}
                      animate={processInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.1 * i + 0.3, duration: 0.6 }}
                      className="bg-grafito p-8 group hover:bg-grafito-light transition-colors duration-500"
                    >
                      <span className="text-arena/20 text-5xl font-bold block mb-6 leading-none" style={{ fontFamily: "var(--font-grotesk)" }}>
                        {step.step}
                      </span>
                      <h3 className="text-yeso font-semibold text-base mb-3" style={{ fontFamily: "var(--font-grotesk)" }}>
                        {step.title}
                      </h3>
                      <p className="text-concreto text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        {step.desc}
                      </p>
                      <div className="mt-8 pt-4 border-t border-white/5">
                        <div className="w-0 h-px bg-arena group-hover:w-full transition-all duration-500" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Sticky project image */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={processInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="lg:col-span-4 lg:sticky lg:top-32"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/images/projects/PH_DORAL_VIEW_6_0.png"
                    alt="PH Doral View"
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                  <div className="absolute inset-0 bg-grafito/30" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="h-px bg-arena/40 mb-3 w-8" />
                    <p className="text-yeso/70 text-xs leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                      PH Doral View — Proceso completo desde movimiento de tierra hasta acabados finales.
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-yeso py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="text-concreto text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "var(--font-grotesk)" }}>
                ¿Tienes un proyecto?
              </p>
              <h3 className="text-grafito font-bold leading-tight" style={{ fontFamily: "var(--font-grotesk)", fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>
                Cotiza tu proyecto hoy.
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 bg-grafito text-yeso px-8 py-4 font-semibold tracking-widest uppercase text-sm hover:bg-grafito/80 transition-all duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                Contactar <span>→</span>
              </Link>
              <Link
                href="/proyectos"
                className="inline-flex items-center justify-center gap-2 border border-grafito/20 text-grafito px-8 py-4 font-semibold tracking-widest uppercase text-sm hover:border-arena hover:text-arena transition-all duration-300"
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
