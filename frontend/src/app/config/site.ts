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

export type NavLabelKey =
  | "about"
  | "competition"
  | "challenge"
  | "register"
  | "calendar"
  | "resources"
  | "downloads"
  | "software"
  | "material"
  | "centers"
  | "partners"
  | "ambassadors"
  | "media"
  | "press"
  | "academy"
  | "contact";

type NavRouteChild = { labelKey: NavLabelKey; to: string };
type NavRouteItem = {
  labelKey: NavLabelKey;
  to: string;
  children?: NavRouteChild[];
};

/** Rutas del nav (labels vía i18n) */
export const navStructure: NavRouteItem[] = [
  {
    labelKey: "competition",
    to: "/competicion/desafio",
    children: [
      { labelKey: "challenge", to: "/competicion/desafio" },
      { labelKey: "register", to: "/competicion/inscribete" },
      { labelKey: "calendar", to: "/competicion/calendario" },
    ],
  },
  {
    labelKey: "resources",
    to: "/competicion/descargas",
    children: [
      { labelKey: "downloads", to: "/competicion/descargas" },
      { labelKey: "software", to: "/software" },
      { labelKey: "material", to: "/competicion/material" },
      { labelKey: "centers", to: "/centros-de-fabricacion" },
    ],
  },
  {
    labelKey: "partners",
    to: "/partners",
    children: [
      { labelKey: "ambassadors", to: "/embajadores" },
      { labelKey: "partners", to: "/partners" },
    ],
  },
  {
    labelKey: "media",
    to: "/media",
    children: [
      { labelKey: "media", to: "/media" },
      { labelKey: "press", to: "/prensa" },
    ],
  },
  { labelKey: "academy", to: "/madcup-academy" },
  { labelKey: "contact", to: "/contacto" },
];

export const aboutNavPath = "/stem-racing-spain";
