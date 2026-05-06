import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros — Más de 25 años en Steel Framing y Drywall",
  description:
    "Conoce a INNOVALIGHT: empresa especializada en estructura metálica, drywall y acabados en yeso con más de 25 años ejecutando proyectos en Panamá y Estados Unidos.",
  alternates: {
    canonical: "https://innovalightpanama.com/nosotros",
  },
  openGraph: {
    title: "Nosotros | INNOVALIGHT",
    description:
      "Más de 25 años ejecutando proyectos residenciales, comerciales e industriales en Panamá y Estados Unidos.",
    url: "https://innovalightpanama.com/nosotros",
  },
};

export default function NosotrosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
