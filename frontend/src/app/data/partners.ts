// Logos, enlaces y grupos del directorio original en research/pages/live-html/partners.html.
import { assetUrl } from "../lib/asset";
export type Partner = {
  name: string;
  logo: string;
  href: string;
  description: string;
  wide?: boolean;
  featured?: boolean;
};

export const partnerGroups: { id: string; title: string; items: Partner[] }[] = [
  {
    id: "principales",
    title: "Partners principales",
    items: [
      {
        name: "Comunidad de Madrid",
        logo: assetUrl("/media/partners/ComunidaddeMadrid.png"),
        href: "https://www.comunidad.madrid/",
        description: "Institución autonómica que respalda el desarrollo de STEM Racing en Madrid.",
        featured: true,
      },
      {
        name: "Junta de Andalucía",
        logo: assetUrl("/media/partners/JuntadeAndalucia.png"),
        href: "https://www.juntadeandalucia.es/",
        description: "Administración autonómica que apoya la competición en Andalucía.",
        wide: true,
        featured: true,
      },
    ],
  },
  {
    id: "sedes",
    title: "Sedes y anfitriones",
    items: [
      {
        name: "Jarama RACE",
        logo: assetUrl("/media/partners/JaramaRACE.png"),
        href: "https://www.jarama.org/",
        description: "Circuito de Madrid en San Sebastián de los Reyes, sede de jornadas de pruebas y regionales.",
      },
      {
        name: "Circuit de Barcelona-Catalunya",
        logo: assetUrl("/media/partners/CircuitdeCatalunya.png"),
        href: "https://www.circuitcat.com/es/",
        description: "Circuito de Montmeló donde se celebran pruebas y encuentros de equipos de Cataluña.",
        wide: true,
        featured: true,
      },
      {
        name: "Ayuntamiento de Jerez",
        logo: assetUrl("/media/partners/AyuntamientodeJerez.png"),
        href: "https://www.jerez.es/",
        description: "La ciudad de Jerez de la Frontera acoge la competición regional en el Museo de la Atalaya.",
        wide: true,
      },
      {
        name: "Ayuntamiento de Málaga + Polo Digital",
        logo: assetUrl("/media/partners/AYTOMALAGAPOLODIGITAL.png"),
        href: "https://www.malaga.eu/",
        description: "El Polo Nacional de Contenidos Digitales de Málaga es punto de encuentro para las jornadas de pruebas.",
        wide: true,
      },
      {
        name: "Sports Summit Madrid",
        logo: assetUrl("/media/partners/SPORTSSUMMITMADRID.png"),
        href: "https://www.sportssummitmadrid.com/",
        description: "Encuentro de la industria deportiva en IFEMA Madrid vinculado a las finales nacionales.",
        wide: true,
        featured: true,
      },
    ],
  },
  {
    id: "patrocinadores",
    title: "Patrocinadores",
    items: [
      {
        name: "SEK Education Group",
        logo: assetUrl("/media/partners/SEKEducationGroup.png"),
        href: "https://www.sek.es/",
        description: "Grupo educativo que reúne a los colegios SEK y la Universidad Camilo José Cela.",
        wide: true,
        featured: true,
      },
      {
        name: "TXM",
        logo: assetUrl("/media/partners/TXM.jpg"),
        href: "https://txm.com/",
        description: "Partner industrial de STEM Racing Spain especializado en fabricación e ingeniería.",
        featured: true,
      },
      {
        name: "CINESA",
        logo: assetUrl("/media/partners/Cinesa.png"),
        href: "https://www.cinesa.es/",
        description: "Red de salas de cine y espacios para eventos en España.",
        wide: true,
        featured: true,
      },
    ],
  },
  {
    id: "colaboradores",
    title: "Entidades colaboradoras",
    items: [
      {
        name: "ONU Turismo",
        logo: assetUrl("/media/partners/ONUTurismo.png"),
        href: "https://www.untourism.int/es",
        description: "Organismo de las Naciones Unidas dedicado al turismo.",
      },
      {
        name: "Universidad Europea",
        logo: assetUrl("/media/partners/UniversidadEuropea.png"),
        href: "https://universidadeuropea.com/",
        description: "Universidad con centros de fabricación en Villaviciosa de Odón y Madrid.",
        wide: true,
      },
      {
        name: "UC3M",
        logo: assetUrl("/media/partners/UC3M_UniversidadCarlosIIIMadrid.jpg"),
        href: "https://www.uc3m.es/Home",
        description: "Universidad Carlos III de Madrid, con actividad docente e investigadora en ingeniería.",
      },
      {
        name: "UCA",
        logo: assetUrl("/media/partners/UCA.png"),
        href: "https://www.uca.es/",
        description: "Universidad de Cádiz, con presencia en los campus de Cádiz, Jerez, Puerto Real y Bahía de Algeciras.",
        wide: true,
      },
      {
        name: "Fundación GESTAMP",
        logo: assetUrl("/media/partners/FundacionGESTAMP.png"),
        href: "https://fundaciongestamp.com/",
        description: "Fundación vinculada al grupo industrial de automoción Gestamp.",
        wide: true,
        featured: true,
      },
      {
        name: "RACE Fundación",
        logo: assetUrl("/media/partners/RACEFundacion.png"),
        href: "https://www.race.es/fundacion-race",
        description: "Fundación del Real Automóvil Club de España, dedicada a la educación y la seguridad vial.",
        wide: true,
        featured: true,
      },
      {
        name: "RACC",
        logo: assetUrl("/media/partners/RACC.png"),
        href: "https://www.racc.es/",
        description: "Club de movilidad que combina servicios de asistencia, formación y automovilismo.",
      },
      {
        name: "COGITIM",
        logo: assetUrl("/media/partners/COGITIM.jpg"),
        href: "https://www.cogitim.es/",
        description: "Colegio Oficial de Graduados e Ingenieros Técnicos Industriales de Madrid.",
        wide: true,
      },
      {
        name: "Madrid Rural Lab",
        logo: assetUrl("/media/partners/MadridRuralLab.jpg"),
        href: "https://madridrurallab.com/",
        description: "Red de laboratorios de fabricación en municipios como Venturada, Chinchón y San Martín de Valdeiglesias.",
      },
      {
        name: "Federación Andaluza de Automovilismo",
        logo: assetUrl("/media/partners/FederacionAndaluzadeAutomovilismo.png"),
        href: "https://www.faa.net/",
        description: "Federación que organiza y promueve el automovilismo deportivo en Andalucía.",
        wide: true,
      },
      {
        name: "4FOUR STEM",
        logo: assetUrl("/media/partners/4FourStem.jpg"),
        href: "https://4fourstem.org/",
        description: "Iniciativa educativa centrada en ciencia, tecnología, ingeniería y matemáticas.",
        wide: true,
      },
    ],
  },
  {
    id: "medios",
    title: "Medios de comunicación",
    items: [
      {
        name: "Radio Marca",
        logo: assetUrl("/media/partners/RadioMARCA.png"),
        href: "https://www.marca.com/radio.html",
        description: "Emisora especializada en información deportiva y retransmisiones en directo.",
      },
      {
        name: "Agencia EFE",
        logo: assetUrl("/media/partners/EFE.png"),
        href: "https://efe.com/",
        description: "Agencia internacional de noticias en español.",
        wide: true,
        featured: true,
      },
      {
        name: "AutoHebdo Sport",
        logo: assetUrl("/media/partners/AutoHebdoSport.jpg"),
        href: "https://autohebdosport.com/",
        description: "Publicación especializada en automovilismo y competición.",
        wide: true,
      },
      {
        name: "Telemadrid",
        logo: assetUrl("/media/partners/Telemadrid.png"),
        href: "https://www.telemadrid.es/",
        description: "Televisión pública de la Comunidad de Madrid.",
        wide: true,
        featured: true,
      },
    ],
  },
  {
    id: "globales",
    title: "Partners globales",
    items: [
      {
        name: "Autodesk",
        logo: assetUrl("/media/partners/Autodesk.png"),
        href: "https://www.autodesk.com",
        description: "Desarrollador de Fusion, una herramienta que los equipos pueden usar para diseñar el monoplaza en 3D.",
        wide: true,
        featured: true,
      },
      {
        name: "Denford",
        logo: assetUrl("/media/partners/Denford.png"),
        href: "https://denford.co.uk/",
        description: "Fabricante de los materiales de competición que distribuye MADCUP en España.",
        wide: true,
      },
      {
        name: "Educational Foundation",
        logo: assetUrl("/media/partners/EducationalFoundation.png"),
        href: "https://www.pmi.org",
        description: "Fundación educativa del Project Management Institute dedicada a la gestión de proyectos entre jóvenes.",
        wide: true,
      },
      {
        name: "Ansys",
        logo: assetUrl("/media/partners/Ansys.png"),
        href: "https://ansys.synopsys.com/",
        description: "Software de simulación para analizar cómo se comporta el aire alrededor del monoplaza.",
        wide: true,
        featured: true,
      },
    ],
  },
];
