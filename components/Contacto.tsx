"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("info@innovalightpanama.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contacto" className="bg-grafito py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-arena/4 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left */}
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
              Hablemos
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-yeso font-bold leading-tight mb-6"
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              ¿Tienes un proyecto?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-concreto-light text-base leading-relaxed mb-10 max-w-md"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Contáctanos por WhatsApp para una cotización rápida. Trabajamos
              con constructoras, arquitectos y desarrolladores en todo Panamá.
            </motion.p>

            {/* Primary CTA — WhatsApp */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              href="https://wa.me/50766728688?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20con%20INNOVALIGHT"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 bg-arena hover:bg-arena-light text-grafito px-8 py-5 font-semibold tracking-widest uppercase text-sm transition-all duration-300 mb-8"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Escribir por WhatsApp
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.a>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-col gap-4 pt-8 border-t border-white/8"
            >
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-3 text-concreto-light hover:text-yeso transition-colors duration-300 group text-left"
              >
                <span className="text-arena/60 text-xs w-4">@</span>
                <span className="text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                  contacto@innovalightpanama.com
                </span>
                <span className="text-arena text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                  {copied ? "Copiado" : "Copiar"}
                </span>
              </button>
              <div className="flex items-center gap-3 text-concreto-light">
                <span className="text-arena/60 text-xs w-4">◎</span>
                <span className="text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                  Cobertura nacional — atendemos proyectos en todo el país
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full aspect-square max-w-sm">
              {/* Outer ring */}
              <div className="absolute inset-0 border border-arena/10 rounded-full" />
              <div className="absolute inset-8 border border-arena/8 rounded-full" />
              <div className="absolute inset-16 border border-arena/10 rounded-full" />
              {/* Center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span
                  className="text-yeso text-2xl font-bold tracking-[0.2em]"
                  style={{ fontFamily: "var(--font-grotesk)" }}
                >
                  INNOVALIGHT
                </span>
                <div className="w-12 h-px bg-arena" />
                <span className="text-arena text-[10px] tracking-[0.3em] uppercase">
                  Panamá
                </span>
              </div>
              {/* Rotating decoration */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-dashed border-arena/10 rounded-full"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
