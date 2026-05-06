import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos — Portafolio de Obras Ejecutadas",
  description:
    "Portafolio de proyectos ejecutados por INNOVALIGHT en Panamá y Estados Unidos: hoteles, torres residenciales, centros comerciales y más de 100 obras completadas.",
  alternates: {
    canonical: "https://innovalightpanama.com/proyectos",
  },
  openGraph: {
    title: "Proyectos | INNOVALIGHT",
    description:
      "Más de 100 proyectos ejecutados en Panamá y Estados Unidos. Hoteles, residencial, comercial e industrial.",
    url: "https://innovalightpanama.com/proyectos",
  },
};

export default function ProyectosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
