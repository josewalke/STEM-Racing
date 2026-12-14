export const site = {
  name: "STEM Racing Spain",
  shortName: "STEM Racing",
  organizer: "Fundación MADCUP",
  tagline:
    "La escuela de motorsport donde el talento joven diseña, fabrica y compite como una escudería profesional.",
  email: "contacto@stemracing.es",
  emailAlt: "stemracing@madcup.es",
  phoneDisplay: "(+34) 647 93 45 97",
  phoneHref: "tel:+34647934597",
  social: {
    x: "https://x.com/STEMRacingSpain",
    instagram: "https://www.instagram.com/stemracingspain",
    youtube: "https://www.youtube.com/@STEMRacingSpain",
    linkedin: "https://www.linkedin.com/company/stem-racing-spain",
    tiktok: "https://www.tiktok.com/@stemracingspain",
  },
} as const;

export type NavChild = { label: string; to: string };
export type NavItem = {
  /** Label corto para desktop */
  label: string;
  to: string;
  children?: NavChild[];
};

/** Nav principal compacta (una línea, sin wrap) */
export const primaryNav: NavItem[] = [
  {
    label: "Competición",
    to: "/competicion/desafio",
    children: [
      { label: "El desafío", to: "/competicion/desafio" },
      { label: "Cómo participar", to: "/competicion/inscribete" },
      { label: "Calendario", to: "/competicion/calendario" },
    ],
  },
  {
    label: "Recursos",
    to: "/competicion/descargas",
    children: [
      { label: "Descargas", to: "/competicion/descargas" },
      { label: "Software", to: "/software" },
      { label: "Material", to: "/competicion/material" },
      { label: "Centros de fabricación", to: "/centros-de-fabricacion" },
    ],
  },
  {
    label: "Partners",
    to: "/partners",
    children: [
      { label: "Embajadores", to: "/embajadores" },
      { label: "Partners", to: "/partners" },
    ],
  },
  {
    label: "Media",
    to: "/media",
    children: [
      { label: "Media", to: "/media" },
      { label: "Prensa", to: "/prensa" },
    ],
  },
  { label: "Academy", to: "/madcup-academy" },
  { label: "Contacto", to: "/contacto" },
];

/** Enlace aparte (no satura el rail) */
export const aboutNav = {
  label: "Qué es",
  to: "/stem-racing-spain",
} as const;
