/** English copy for STEM Racing Spain (mirrors content.ts shape). */
import { assetUrl } from "../lib/asset";
import * as es from "./content";

export const stemRacingSpain = {
  title: "STEM Racing Spain",
  heroHeadline: "Race like a real team",
  summary:
    "Teams aged 9 to 19 design, manufacture and race a compressed-air scale single-seater.",
  paragraphs: [
    "Organised in teams of 3 to 6, participants run a full team project: engineering, CAD design, manufacturing, marketing, communications, sponsorship and presenting to a jury.",
    "On track they race in acceleration drag races against other teams in their class. Off track they defend technical and enterprise portfolios.",
  ],
  pillars: [
    {
      label: "01",
      title: "Design & engineering",
      body: "CAD, simulations and technical decisions with a motorsport mindset.",
    },
    {
      label: "02",
      title: "Manufacturing",
      body: "From digital file to a real car, using centres and professional tools.",
    },
    {
      label: "03",
      title: "Team operations",
      body: "Marketing, sponsorship, sustainability and team management.",
    },
    {
      label: "04",
      title: "Competition",
      body: "Scrutineering, racing, portfolios and verbal presentation to judges.",
    },
  ],
  spain: [
    "Fundación MADCUP organises STEM Racing in Spain and connects education, industry and innovation with motorsport.",
    "Worldwide, the UK-based organisation oversees each country and hosts the international finals alongside a Formula 1 Grand Prix.",
    "Many participants later join Formula Student. The programme promotes STEAM skills with professional tools from an early age.",
  ],
};

export const desafio = {
  title: "The challenge",
  summary:
    "Four classes, six assessment areas and a motorsport standard applied to school teams.",
  categories: [
    {
      title: "Primary Class",
      body: "Aimed at the youngest (approx. 5–11): 20 m track, cardboard manufacturing and a 4 g propulsion cartridge.",
    },
    {
      title: "Entry Class",
      body: "Aimed at ages 9–12. A full first contact with design, manufacturing and racing.",
    },
    {
      title: "Development Class",
      body: "Aimed at ages 12–15. Higher technical and team-management demands.",
    },
    {
      title: "Professional Class",
      body: "Aimed at ages 15–19. Advanced level: simulations, portfolios and on-track performance.",
    },
  ],
  aspects: [
    {
      title: "Scrutineering",
      body: "Checks against general, performance and safety regulations before the first race.",
    },
    {
      title: "Racing",
      body: "Drag races on parallel tracks: qualifying by best time and knockout rounds.",
    },
    {
      title: "Technical portfolio",
      body: "Physical tests, simulations, design and manufacturing process, defended before engineering judges.",
    },
    {
      title: "Enterprise portfolio",
      body: "Marketing, funding, sustainability and team strategy before business judges.",
    },
    {
      title: "Pit display",
      body: "Public pit display: team image and marketing assessment.",
    },
    {
      title: "Verbal presentation",
      body: "Delivery, body language, content and staging of the team presentation.",
    },
  ],
  who: [
    "STEM Racing is designed for young people up to 19. Starting from age 9 is recommended.",
    "Age ranges are indicative: age is not exclusive. Younger teams often compete in higher classes.",
  ],
};

export const descargas = {
  title: "Downloads",
  summary: "CAD files, regulations and documents needed to take part in STEM Racing Spain.",
  cad: [
    { label: "Entry Class", categories: ["entry"], href: assetUrl("/recursos/2026/09/Entry-Class.zip") },
    {
      label: "Development Class",
      categories: ["development"],
      href: assetUrl("/recursos/2026/09/Development-Class.zip"),
    },
    {
      label: "Professional Class",
      categories: ["professional"],
      href: assetUrl("/recursos/2026/09/Profesional-Class.zip"),
    },
    { label: "Standard bushing", href: assetUrl("/recursos/2025/12/Buje-Estandar.zip") },
    { label: "CO2 cartridge", href: assetUrl("/recursos/2025/12/Cartucho-CO2.zip") },
    { label: "Standard axle", href: assetUrl("/recursos/2025/12/Eje-Estandar.zip") },
    { label: "Standard wheel", href: assetUrl("/recursos/2025/12/Rueda-Estandar.zip") },
    {
      label: "STEM Racing model block",
      href: assetUrl("/recursos/2025/12/Stock-STEM-Racing.zip"),
    },
    { label: "Decals", href: assetUrl("/recursos/2025/12/Decals.zip") },
  ],
  regs: es.descargas.regs,
  tools: [
    {
      label: "2025 STEM Racing Scrutineering Set",
      href: assetUrl("/recursos/2025/09/uniqueingenieros_2025-stem-racing-scrutineering-set-1-dxf_2025-08-29_1807.zip"),
    },
    {
      label: "Parental data consent form",
      href: assetUrl("/recursos/2025/07/01-CONSENTIMIENTO-DATOS-TUTORES-LEGALES-.docx"),
    },
  ],
};

export const calendario = {
  title: "2027 calendar",
  summary:
    "Venues are provisional. Upcoming confirmations: Region of Murcia, Valencian Community and the Canary Islands.",
  groups: [
    {
      title: "Test days · March 2027",
      items: [
        {
          title: "Madrid",
          body: "09:00–18:00 · Circuito de Madrid Jarama – RACE · Vía de Servicio A-1, km 28, San Sebastián de los Reyes.",
        },
        {
          title: "Andalusia",
          body: "09:00–18:00 · Polo Digital Málaga · Av. de Sor Teresa Prat, 15, Málaga.",
        },
        {
          title: "Catalonia",
          body: "09:00–18:00 · Circuit de Barcelona-Catalunya · Mas La Moreneta s/n, Montmeló.",
        },
      ],
    },
    {
      title: "Regionals · April & May 2027",
      items: [
        {
          title: "Madrid",
          body: "09:00–18:00 · Circuito de Madrid Jarama – RACE.",
        },
        {
          title: "Andalusia",
          body: "09:00–18:00 · Museo de la Atalaya, Jerez de la Frontera.",
        },
        {
          title: "Catalonia",
          body: "09:00–18:00 · Circuit de Barcelona-Catalunya, Montmeló.",
        },
      ],
    },
    {
      title: "National finals · Madrid",
      items: [
        {
          title: "15 June",
          body: "09:00–18:00 · Creative Campus Universidad Europea · Calle de María de Molina, 39, Madrid.",
        },
        {
          title: "16 & 17 June",
          body: "09:00–18:00 · Sports Summit Madrid | IFEMA · Av. del Partenón, 5, Madrid.",
        },
      ],
    },
  ],
};

export const software = {
  title: "Software",
  summary: "CAD, CFD and CAM recommended by STEM Racing to design, simulate and manufacture the car.",
  pipeline: [
    { step: "01", label: "Design", tool: "CAD" },
    { step: "02", label: "Simulate", tool: "CFD" },
    { step: "03", label: "Manufacture", tool: "CAM" },
  ],
  items: [
    {
      phase: "CAD",
      step: "01",
      title: "Fusion",
      subtitle: "Car design",
      body: "The recommended tool to model the car. The student licence covers what you need for the season project.",
      href: "https://www.autodesk.com/education/edu-software/overview",
      cta: "Download Fusion for students",
      image: assetUrl("/media/software/fusion-cad.jpg"),
      vendor: "Autodesk",
    },
    {
      phase: "CFD",
      step: "02",
      title: "Ansys Discovery",
      subtitle: "Airflow — beginner level",
      body: "Visual, immediate aerodynamics simulation. Ideal if the team is new to CFD. Included in Ansys Student.",
      href: "https://www.ansys.com/academic/students",
      cta: "Download Ansys Student",
      image: assetUrl("/media/software/ansys-discovery.jpg"),
      vendor: "Ansys",
    },
    {
      phase: "CFD",
      step: "02",
      title: "Ansys Fluent",
      subtitle: "Airflow — advanced level",
      body: "More control and precision for teams with simulation experience. Also included in Ansys Student.",
      href: "https://www.ansys.com/academic/students",
      cta: "Download Ansys Student",
      image: assetUrl("/media/software/ansys-fluent.jpg"),
      vendor: "Ansys",
    },
    {
      phase: "CAM",
      step: "03",
      title: "Fusion",
      subtitle: "CNC milling",
      body: "Programme and export machining operations. Especially useful if you already design in Fusion.",
      href: "https://www.autodesk.com/education/edu-software/overview",
      cta: "Download Fusion for students",
      image: assetUrl("/media/software/fusion-cam.jpg"),
      vendor: "Autodesk",
    },
  ],
};

export const material = {
  title: "Material",
  summary: "Official track, propulsion and components. Made by Denford Ltd and distributed in Spain by MADCUP.",
  heroHeadline: "Everything your team needs",
  paragraphs: [
    "STEM Racing materials are manufactured by Denford Ltd. Fundación MADCUP is the official distributor in Spain.",
    "Any order placed on the Denford website is redirected to MADCUP. For prices, lead times or team orders, email tienda@madcup.es.",
  ],
  points: [
    {
      label: "01",
      title: "Official manufacturer",
      body: "Denford Ltd produces the homologated material for the STEM Racing competition.",
    },
    {
      label: "02",
      title: "Distribution in Spain",
      body: "MADCUP handles orders, shipping and commercial support nationwide.",
    },
    {
      label: "03",
      title: "One channel",
      body: "If you buy on denford.com, the order ends up with MADCUP. One point of contact.",
    },
  ],
  nextSteps: [
    { label: "Check regulations", href: "/competicion/descargas", hint: "Parts & dimensions" },
    { label: "Manufacturing centres", href: "/centros-de-fabricacion", hint: "CNC & milling" },
    { label: "Design software", href: "/software", hint: "CAD · CFD · CAM" },
  ],
  shop: "https://tienda.fundacionmadcup.org",
  shopLabel: "STEM Racing shop",
  email: "mailto:tienda@madcup.es?subject=Stem%20Racing%20Spain.%20Purchase%20of%20materials",
  emailLabel: "tienda@madcup.es",
};

export const centros = {
  title: "Manufacturing centres",
  summary: "A network of centres where teams can manufacture their cars.",
  items: es.centros.items,
};

export const embajadores = es.embajadores.map((person) => ({
  ...person,
  // Keep Spanish bios for now on secondary profiles; areas translated where clear
}));

export const media = {
  title: "Media",
  summary: "Galleries and videos from STEM Racing Spain test days, regionals and finals.",
  galleries: es.media.galleries,
  videos: es.media.videos,
};

export const prensa = {
  title: "Press",
  summary: "Press releases and media coverage of STEM Racing Spain.",
  notes: es.prensa.notes,
};

export const academy = {
  title: "Madcup Academy",
  summary:
    "MADCUP’s official learning platform with guides, video tutorials and training sessions for STEM Racing.",
  paragraphs: [
    "On Madcup Academy you get technical guides, video tutorials, mentoring and training sessions.",
    "Enrolment is optional and independent from STEM Racing Spain registration.",
  ],
  href: "https://academy.fundacionmadcup.org/",
};

export const contacto = {
  title: "Contact",
  summary: "Talk to the STEM Racing Spain team. We aim to reply within 2–3 working days.",
  email: "contacto@stemracing.es",
  phone: "(+34) 647 93 45 97",
  phoneHref: "tel:+34647934597",
  responseTime: "2–3 working days",
  motives: [
    { value: "participar", label: "I want to take part" },
    { value: "docente", label: "I am a teacher" },
    { value: "centro", label: "I want to register my school" },
    { value: "patrocinio", label: "I want to sponsor" },
    { value: "presupuesto", label: "I need a quote" },
    { value: "incidencia", label: "I have an issue" },
    { value: "otros", label: "Other" },
  ],
  social: es.contacto.social,
};

export const inscribete = {
  title: "Register",
  summary: "2026–27 season. Every student and every responsible adult needs their own account to take part.",
  portal: "https://app.stemracing.es/",
  infoHref: "https://tienda.fundacionmadcup.org/preinscripcion/",
  steps: [
    {
      step: "01",
      title: "Create your free account",
      body: "Individual signup is the first step. You can register even if you do not have a team yet.",
    },
    {
      step: "02",
      title: "Build your team",
      body: "Gather 3 to 6 members and share design, manufacturing, marketing and presentation roles.",
    },
    {
      step: "03",
      title: "The adult registers the team",
      body: "The responsible adult formalises the team and manages members on the platform.",
    },
    {
      step: "04",
      title: "Prepare the car and race",
      body: "Design, manufacture, practise and arrive at your class events with materials and regulations ready.",
    },
  ],
  costs: [
    {
      title: "Individual account",
      body: "Creating your platform account is free.",
      status: "Included",
    },
    {
      title: "Team registration",
      body: "Fee per team and class. Confirm the current amount with the organisers.",
      status: "Ask",
    },
    {
      title: "Official materials",
      body: "Denford components and kits via the MADCUP / STEM Racing shop.",
      status: "Quote",
    },
    {
      title: "Travel & logistics",
      body: "Trips to regionals or nationals vary by venue and calendar.",
      status: "Variable",
    },
    {
      title: "Sponsorship",
      body: "Teams can raise support from companies and schools to cover part of the cost.",
      status: "Optional",
    },
  ],
};
