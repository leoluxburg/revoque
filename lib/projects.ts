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
    name: "Sheraton Panama Hotel & Towers",
    location: "Ciudad de Panamá",
    duration: "24 meses",
    type: "Hotelero · Torre",
    scope: [
      "Steel framing",
      "Drywall",
      "Cielo raso",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/sheraton-panama.jpg",
    featured: true,
  },
  {
    name: "Hard Rock Hotel Panama",
    location: "Ciudad de Panamá",
    duration: "20 meses",
    type: "Hotelero",
    scope: [
      "Steel framing",
      "Drywall",
      "Cielo raso",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/hardrock_hotel.jpg",
  },
  {
    name: "Business Park Panama",
    location: "Ciudad de Panamá",
    duration: "18 meses",
    type: "Comercial · Oficinas",
    scope: [
      "Steel framing",
      "Drywall",
      "Cielo raso",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/Business-Park-Panama.jpg",
  },
  {
    name: "Hotel Meliá Panama",
    location: "Ciudad de Panamá",
    duration: "22 meses",
    type: "Hotelero",
    scope: [
      "Steel framing",
      "Drywall",
      "Cielo raso",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/hotel-melia.jpg",
  },
  {
    name: "Imperial Panama",
    location: "Ciudad de Panamá",
    duration: "16 meses",
    type: "Hotelero · Torre",
    scope: [
      "Steel framing",
      "Drywall",
      "Cielo raso",
      "Revestimientos de pisos y paredes",
      "Pintura general",
    ],
    image: "/images/projects/imperial-panama.jpeg",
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
