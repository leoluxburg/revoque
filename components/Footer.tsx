const currentYear = new Date().getFullYear();

import Link from "next/link";

const links = [
  { label: "Servicios", href: "/servicios" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Contacto", href: "/contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-grafito border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <span
                className="text-yeso text-lg tracking-[0.2em] font-bold"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                INNOVALIGHT
              </span>
              <div className="w-full h-px bg-arena mt-1 mb-1.5" />
              <span className="text-concreto text-[9px] tracking-[0.25em]">
                ACABADOS EN YESO · PANAMÁ
              </span>
            </div>
            <p
              className="text-concreto text-xs max-w-xs leading-relaxed mt-2"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Especialistas en estructura metálica, drywall y acabados en
              yeso para proyectos comerciales y residenciales en Panamá.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-concreto hover:text-yeso text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ fontFamily: "var(--font-grotesk)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col lg:flex-row lg:justify-between gap-3">
          <span className="text-concreto/50 text-[10px] tracking-wider">
            © {currentYear} INNOVALIGHT. Todos los derechos reservados.
          </span>
          <span className="text-concreto/50 text-[10px] tracking-wider">
            Ciudad de Panamá, República de Panamá
          </span>
        </div>
      </div>
    </footer>
  );
}
