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

export const metadata: Metadata = {
  title: "INNOVALITE — Acabados en Yeso · Panamá",
  description:
    "Especialistas en estructura metálica, drywall y acabados en yeso para proyectos comerciales y residenciales en Panamá.",
  keywords:
    "innovalite, acabados en yeso, drywall, estructura metálica, cielorrasos, Panama, construcción",
  openGraph: {
    title: "INNOVALITE — El acabado que define la obra.",
    description:
      "Especialistas en estructura metálica, drywall y acabados en yeso para proyectos en Panamá.",
    locale: "es_PA",
    type: "website",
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
