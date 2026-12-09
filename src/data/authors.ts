/**
 * Author registry — single source of truth for bylines.
 * Roster is closed: see _AUTHOR_BYLINE_STANDARD.md (article-automation root).
 * Never add a persona without an explicit editorial decision.
 */
export type Author = {
  slug: string;
  name: string;
  role: string;
  org: string;
  bio: string;
  linkedin: string;
  pagePath: string;
  languages: string[];
  knowsAbout: string[];
};

const ORG = "Hongye Furniture Group";

export const celia: Author = {
  slug: "celia-moreau",
  name: "Celia Moreau",
  role: "Planificadora de Espacios Interiores | Especialista en Hostelería y Educación",
  org: ORG,
  bio: "Celia Moreau es Planificadora de Espacios Interiores en Hongye Furniture Group, centrada en el diseño de entornos de hostelería, educación y aprendizaje. Acompaña proyectos de FF&E desde el plano de espacio hasta la selección de materiales y la revisión de muestras, con más de 7 años de experiencia y más de 150 proyectos en Francia, África francófona y América Latina.",
  linkedin: "linkedin.com/in/celia-moreau-hongye-furniture",
  pagePath: "/autora/celia-moreau/",
  languages: ["es", "fr"],
  knowsAbout: [
    "FF&E hotelero",
    "Mobiliario escolar K-12",
    "Planificación de espacios",
    "Selección de materiales y acabados",
  ],
};

export const siteAuthor: Author = celia;

export const authors = { celia };

export function authorByPage(path: string): Author | undefined {
  return Object.values(authors).find((a) => a.pagePath === path);
}

const ES_MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/** 2026-12-04 -> "4 de diciembre de 2026" */
export function formatEsDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} de ${ES_MONTHS[m - 1]} de ${y}`;
}
