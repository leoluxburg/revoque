export type Project = {
  name: string;
  location?: string;
  size?: string;
  units?: string;
  duration: string;
  type: string;
  description?: string;
  scope: string[];
  image: string;
  featured?: boolean;
};

export const panamaProjects: Project[] = [
  {
    name: "PH Balcony",
    location: "Hato Pintado, Ciudad de Panamá",
    size: "15,800 m²",
    units: "119 Apartamentos",
    duration: "22 meses",
    type: "Residencial · Torre",
    description:
      "Proyecto ejecutado como contratista general. Se implementaron paredes livianas de OSB con revestimiento de gypsum, logrando resistencia similar a paredes tradicionales, mejores propiedades termoacústicas, menor tiempo de instalación y reducción en consumo de agua durante la construcción.",
    scope: [
      "Fachada de bloque",
      "Paredes internas (sistema liviano)",
      "Instalación de porcelanato",
      "Revestimiento de paredes",
      "Plomería general y artefactos",
      "Sistema contra incendio",
      "Sistema de gas",
      "Áreas sociales",
      "Impermeabilización",
      "Revestimiento de piscina",
      "Pintura general",
    ],
    image: "/images/projects/PH_BALCONY_0.png",
    featured: true,
  },
  {
    name: "PH Doral View",
    location: "Calle 6½ Loma Bonita, Río Abajo, Ciudad de Panamá",
    size: "3,400 m²",
    units: "32 Apartamentos",
    duration: "18 meses",
    type: "Residencial · Multifamiliar",
    description:
      "Proyecto integral ejecutado desde movimiento de tierra hasta acabados finales. Se usaron paredes livianas rellenas de concreto aligerado que reducen el peso estructural en un 40%, disminuyen costos y el tiempo de ejecución en un 25%, mejorando el aislamiento térmico. Incluyó consultoría pre-construcción y rediseño estructural de concreto a acero.",
    scope: [
      "Movimiento de tierra",
      "Fundaciones",
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Electricidad general",
      "Plomería general y artefactos",
      "Sistema contra incendio",
      "Sistema de gas",
      "Sistema de alarmas",
      "Revestimientos de pisos y paredes",
      "Cocinas, closets, puertas y ventanas",
      "Infraestructura",
      "Pintura general",
    ],
    image: "/images/projects/PH_DORAL_VIEW_6_0.png",
  },
  {
    name: "PH Rio Alto",
    location: "Calle 19, Río Abajo, Ciudad de Panamá",
    size: "1,200 m²",
    units: "12 Apartamentos",
    duration: "7 meses",
    type: "Residencial · Boutique",
    description:
      "Proyecto ejecutado como contratista general con todas las etapas de construcción. Se aplicaron paredes livianas con concreto aligerado para reducir peso estructural, ahorro en costos y tiempo. Incluyó consultoría pre-construcción, análisis de factibilidad y optimización del diseño.",
    scope: [
      "Movimiento de tierra",
      "Fundaciones",
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Electricidad general",
      "Plomería general y artefactos",
      "Sistema contra incendio",
      "Sistema de gas",
      "Sistema de alarmas",
      "Revestimientos de pisos y paredes",
      "Cocinas, closets, puertas y ventanas",
      "Infraestructura",
      "Pintura general",
    ],
    image: "/images/projects/PH_RIO_ALTO_0.png",
  },
  {
    name: "PH Las Acacias Suites",
    location: "Calle 139 Este, Villa de Las Acacias",
    size: "3,000 m²",
    units: "30 Apartamentos",
    duration: "16 meses",
    type: "Residencial · Multifamiliar",
    scope: [
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Cielo raso",
      "Electricidad general",
      "Plomería general y artefactos",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/PH_LAS_ACACIAS_SUITES_0.png",
  },
  {
    name: "PH Miraflores Suites",
    location: "Miraflores, Bethania, Ciudad de Panamá",
    size: "1,700 m²",
    units: "16 Apartamentos",
    duration: "16 meses",
    type: "Residencial · Boutique",
    scope: [
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Cielo raso",
      "Electricidad general",
      "Plomería general y artefactos",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/PH_MIRAFLORES_SUITES_0.png",
  },
  {
    name: "PH Trebol",
    location: "Juan Díaz, Distrito Panamá",
    size: "3,000 m²",
    units: "30 Apartamentos",
    duration: "20 meses",
    type: "Residencial · Multifamiliar",
    scope: [
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Cielo raso",
      "Electricidad general",
      "Plomería general y artefactos",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/PH_TREBOL_0.png",
  },
  {
    name: "PH Vistas de Chanis",
    location: "Chanis, Panamá",
    size: "1,200 m²",
    units: "12 Apartamentos",
    duration: "10 meses",
    type: "Residencial · Boutique",
    scope: [
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Cielo raso",
      "Electricidad general",
      "Plomería general y artefactos",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/PH_VISTAS_DE_CHANIS_0.png",
  },
  {
    name: "PH Villa Lucre",
    location: "Villa Lucre, Panamá",
    size: "800 m²",
    units: "9 Apartamentos",
    duration: "6 meses",
    type: "Residencial",
    scope: [
      "Estructura",
      "Paredes de fachada (sistema liviano)",
      "Paredes internas (sistema liviano)",
      "Cielo raso",
      "Electricidad general",
      "Plomería general y artefactos",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/PH_VILLA_LUCRE_0.png",
  },
];

export const usaProjects: Project[] = [
  {
    name: "South West Medical Center",
    location: "Dallas, Texas",
    duration: "24 meses",
    type: "Comercial · Centro Médico",
    scope: [
      "Steel framing",
      "Drywall",
    ],
    image: "/images/projects/dallasmedicalcenter.png",
    featured: true,
  },
  {
    name: "Dallas Cowboys Stadium",
    location: "Arlington, Texas",
    duration: "32 meses",
    type: "Comercial · Estadio",
    scope: [
      "Steel framing",
      "Drywall",
    ],
    image: "/images/projects/dallascowboystadium.jpg",
  },
  {
    name: "Devon Tower",
    location: "Oklahoma City, Oklahoma",
    duration: "16 meses",
    type: "Comercial · Torre",
    scope: [
      "Steel framing",
      "Drywall",
    ],
    image: "/images/projects/devontower.jpg",
  },
  {
    name: "Dallas One Arts Plaza",
    location: "Dallas, Texas",
    duration: "18 meses",
    type: "Comercial · Cultural",
    scope: [
      "Steel framing",
      "Drywall",
    ],
    image: "/images/projects/Dallas_One_Arts_Plaza.jpg",
  },
];

export const allProjects: Project[] = [...panamaProjects, ...usaProjects];

export const homeProjects = panamaProjects.slice(0, 6);
