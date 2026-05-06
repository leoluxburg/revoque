import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios — Steel Framing, Drywall y Acabados en Yeso",
  description:
    "Servicios especializados en estructura metálica (steel framing), drywall, cielo raso, revestimientos y acabados en yeso para proyectos residenciales y comerciales en Panamá.",
  alternates: {
    canonical: "https://innovalightpanama.com/servicios",
  },
  openGraph: {
    title: "Servicios | INNOVALIGHT",
    description:
      "Steel framing, drywall, cielo raso y acabados en yeso para proyectos en Panamá.",
    url: "https://innovalightpanama.com/servicios",
  },
};

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
