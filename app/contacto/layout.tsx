import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto — Solicita tu Cotización",
  description:
    "Contáctanos para cotizar tu proyecto. INNOVALIGHT atiende proyectos en toda la República de Panamá. Respuesta rápida por WhatsApp.",
  alternates: {
    canonical: "https://innovalightpanama.com/contacto",
  },
  openGraph: {
    title: "Contacto | INNOVALIGHT",
    description:
      "Solicita cotización para tu proyecto de steel framing, drywall o acabados en yeso en Panamá.",
    url: "https://innovalightpanama.com/contacto",
  },
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
