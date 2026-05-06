import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const BASE_URL = "https://innovalightpanama.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "INNOVALIGHT — Acabados en Yeso · Panamá",
    template: "%s | INNOVALIGHT",
  },
  description:
    "Especialistas en estructura metálica, drywall y acabados en yeso para proyectos comerciales y residenciales en Panamá. Más de 25 años de experiencia.",
  keywords:
    "innovalight, acabados en yeso, drywall, estructura metálica, steel framing, cielorrasos, Panama, construcción, contratista",
  authors: [{ name: "INNOVALIGHT" }],
  creator: "INNOVALIGHT",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "INNOVALIGHT — El acabado que define la obra.",
    description:
      "Especialistas en estructura metálica, drywall y acabados en yeso para proyectos en Panamá. Más de 25 años de experiencia.",
    url: BASE_URL,
    siteName: "INNOVALIGHT",
    locale: "es_PA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INNOVALIGHT — El acabado que define la obra.",
    description:
      "Especialistas en estructura metálica, drywall y acabados en yeso para proyectos en Panamá.",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
