/** Contenido migrado desde stemracing.es (research/ archive). */
import { assetUrl } from "../lib/asset";

export const stemRacingSpain = {
  title: "STEM Racing Spain",
  heroHeadline: "Compite como una escudería",
  summary:
    "Equipos de 9 a 19 años diseñan, fabrican y hacen correr un monoplaza a escala propulsado por aire comprimido.",
  paragraphs: [
    "Organizados en equipos de 3 a 6 integrantes, los participantes desarrollan un proyecto completo de escudería: ingeniería, diseño CAD, fabricación, marketing, comunicación, captación de patrocinios y presentación ante jurado.",
    "En pista, compiten en drag races de aceleración contra otros equipos de su categoría. Fuera de pista, defienden portfolios técnicos y de empresa.",
  ],
  pillars: [
    {
      label: "01",
      title: "Diseño e ingeniería",
      body: "CAD, simulaciones y decisiones técnicas con criterio de motorsport.",
    },
    {
      label: "02",
      title: "Fabricación",
      body: "Del archivo digital al monoplaza real, con centros y herramientas profesionales.",
    },
    {
      label: "03",
      title: "Escudería",
      body: "Marketing, patrocinio, sostenibilidad y gestión de equipo.",
    },
    {
      label: "04",
      title: "Competición",
      body: "Escrutinio, carreras, portfolios y presentación verbal ante jueces.",
    },
  ],
  spain: [
    "Fundación MADCUP organiza STEM Racing en España y conecta educación, industria e innovación con el motorsport.",
    "A nivel mundial, la organización con sede en UK supervisa cada país y celebra las finales internacionales junto a un Gran Premio de Fórmula 1.",
    "Muchos participantes continúan después en Fórmula Student. El programa fomenta valores STEAM con herramientas profesionales desde edades tempranas.",
  ],
};

export const desafio = {
  title: "El desafío",
  summary:
    "Cuatro categorías, seis pruebas de evaluación y un estándar de motorsport aplicado a equipos escolares.",
  categories: [
    {
      title: "Primary Class",
      body: "Orientada a los más pequeños (aprox. 5–11 años): pista de 20 m, fabricación en cartón y cartucho de propulsión de 4 g.",
    },
    {
      title: "Entry Class",
      body: "Orientada a 9–12 años. Primer contacto completo con diseño, fabricación y competición.",
    },
    {
      title: "Development Class",
      body: "Orientada a 12–15 años. Mayor exigencia técnica y de gestión de escudería.",
    },
    {
      title: "Professional Class",
      body: "Orientada a 15–19 años. Nivel alto: simulaciones, portfolios y rendimiento en pista.",
    },
  ],
  aspects: [
    {
      title: "Escrutinio",
      body: "Verificación de regulaciones generales, de rendimiento y de seguridad antes de la primera carrera.",
    },
    {
      title: "Carreras",
      body: "Drag races en pistas paralelas: clasificatorias por mejor tiempo y eliminatorias (knockouts).",
    },
    {
      title: "Portfolio técnico",
      body: "Pruebas físicas, simulaciones, proceso de diseño y fabricación, defendido ante jueces de ingeniería.",
    },
    {
      title: "Portfolio de empresa",
      body: "Marketing, financiación, sostenibilidad y estrategia de escudería ante jueces de negocio.",
    },
    {
      title: "Stand promocional",
      body: "Pit Display abierto al público: imagen del equipo y evaluación de marketing.",
    },
    {
      title: "Presentación verbal",
      body: "Expresión, lenguaje no verbal, contenido y puesta en escena del equipo.",
    },
  ],
  who: [
    "STEM Racing está pensado para jóvenes de hasta 19 años. Se recomienda iniciar a partir de los 9 años.",
    "Los rangos de edad son orientativos: la edad no es excluyente. Hay equipos jóvenes compitiendo en categorías superiores.",
  ],
};

export const descargas = {
  title: "Descargas",
  summary: "Archivos CAD, regulaciones y documentos necesarios para participar en STEM Racing Spain.",
  cad: [
    { label: "Entry Class", categories: ["entry"], href: assetUrl("/recursos/2026/09/Entry-Class.zip") },
    {
      label: "Development Class", categories: ["development"],
      href: assetUrl("/recursos/2026/09/Development-Class.zip"),
    },
    {
      label: "Professional Class", categories: ["professional"],
      href: assetUrl("/recursos/2026/09/Profesional-Class.zip"),
    },
    { label: "Buje estándar", href: assetUrl("/recursos/2025/12/Buje-Estandar.zip") },
    { label: "Cartucho CO2", href: assetUrl("/recursos/2025/12/Cartucho-CO2.zip") },
    { label: "Eje estándar", href: assetUrl("/recursos/2025/12/Eje-Estandar.zip") },
    { label: "Rueda estándar", href: assetUrl("/recursos/2025/12/Rueda-Estandar.zip") },
    {
      label: "Model Block STEM Racing",
      href: assetUrl("/recursos/2025/12/Stock-STEM-Racing.zip"),
    },
    { label: "Decals", href: assetUrl("/recursos/2025/12/Decals.zip") },
  ],
  regs: [
    {
      label: "PMI 25 Project Management Guide",
      href: assetUrl("/recursos/2025/09/PMI-25-Project-Managment-Guide.pdf"),
    },
    {
      label: "Competition Guidebook 2026-2027 PRIMARY", categories: ["primary"],
      href: assetUrl("/recursos/2026/09/Guidebook-2026-2027-PRIMARY.pdf"),
    },
    {
      label: "Competition Regulations 2026-2027 DEV PRO", categories: ["development", "professional"],
      href: assetUrl("/recursos/2026/09/STEM-Racing-Competition-Regulations-2026-2027-DEV-PRO.pdf"),
    },
    {
      label: "Development Technical Regulations 2026-2027", categories: ["development"],
      href: assetUrl("/recursos/2026/09/STEM-Racing-Development-Technical-Regulations-2026-2027-ES.pdf"),
    },
    {
      label: "Entry Competition Guidebook 2026-2027", categories: ["entry"],
      href: assetUrl("/recursos/2026/09/STEM-Racing-Entry-Competition-Guidebook-2026-2027.pdf"),
    },
    {
      label: "Professional Class Tech Regs 2026-2027", categories: ["professional"],
      href: assetUrl("/recursos/2026/09/STEM-Racing-Professional-Technical-Regulations-2026-2027.pdf"),
    },
  ],
  tools: [
    {
      label: "2025 STEM Racing Scrutineering Set",
      href: assetUrl("/recursos/2025/09/uniqueingenieros_2025-stem-racing-scrutineering-set-1-dxf_2025-08-29_1807.zip"),
    },
    {
      label: "Consentimiento datos tutores legales",
      href: assetUrl("/recursos/2025/07/01-CONSENTIMIENTO-DATOS-TUTORES-LEGALES-.docx"),
    },
  ],
};

export const calendario = {
  title: "Calendario 2027",
  summary:
    "Las sedes son provisionales. Próxima confirmación de nuevas sedes: Región de Murcia, Comunidad Valenciana y Canarias.",
  groups: [
    {
      title: "Jornadas de pruebas · Marzo 2027",
      items: [
        {
          title: "Madrid",
          body: "9:00–18:00 · Circuito de Madrid Jarama – RACE · Vía de Servicio A-1, km 28, San Sebastián de los Reyes.",
        },
        {
          title: "Andalucía",
          body: "9:00–18:00 · Polo Digital Málaga · Av. de Sor Teresa Prat, 15, Málaga.",
        },
        {
          title: "Cataluña",
          body: "9:00–18:00 · Circuito de Barcelona-Cataluña · Mas La Moreneta s/n, Montmeló.",
        },
      ],
    },
    {
      title: "Regionales · Abril y mayo 2027",
      items: [
        {
          title: "Madrid",
          body: "9:00–18:00 · Circuito de Madrid Jarama – RACE.",
        },
        {
          title: "Andalucía",
          body: "9:00–18:00 · Museo de la Atalaya, Jerez de la Frontera.",
        },
        {
          title: "Cataluña",
          body: "9:00–18:00 · Circuito de Barcelona-Cataluña, Montmeló.",
        },
      ],
    },
    {
      title: "Finales nacionales · Madrid",
      items: [
        {
          title: "15 de junio",
          body: "9:00–18:00 · Creative Campus Universidad Europea · Calle de María de Molina, 39, Madrid.",
        },
        {
          title: "16 y 17 de junio",
          body: "9:00–18:00 · Sports Summit Madrid | IFEMA · Av. del Partenón, 5, Madrid.",
        },
      ],
    },
  ],
};

export const software = {
  title: "Software",
  summary: "CAD, CFD y CAM recomendados por STEM Racing para diseñar, simular y fabricar el monoplaza.",
  pipeline: [
    { step: "01", label: "Diseñar", tool: "CAD" },
    { step: "02", label: "Simular", tool: "CFD" },
    { step: "03", label: "Fabricar", tool: "CAM" },
  ],
  items: [
    {
      phase: "CAD",
      step: "01",
      title: "Fusion",
      subtitle: "Diseño del monoplaza",
      body: "La herramienta recomendada para modelar el coche. Con la licencia de estudiante tienes lo necesario para el proyecto de temporada.",
      href: "https://www.autodesk.com/education/edu-software/overview",
      cta: "Descargar Fusion para estudiantes",
      image: assetUrl("/media/software/fusion-cad.jpg"),
      vendor: "Autodesk",
    },
    {
      phase: "CFD",
      step: "02",
      title: "Ansys Discovery",
      subtitle: "Flujo de aire, nivel inicial",
      body: "Simulación de aerodinámica de forma visual e inmediata. Ideal si el equipo empieza con CFD. Incluido en Ansys Student.",
      href: "https://www.ansys.com/academic/students",
      cta: "Descargar Ansys Student",
      image: assetUrl("/media/software/ansys-discovery.jpg"),
      vendor: "Ansys",
    },
    {
      phase: "CFD",
      step: "02",
      title: "Ansys Fluent",
      subtitle: "Flujo de aire, nivel avanzado",
      body: "Más control y precisión para equipos con experiencia en simulación. También incluido en Ansys Student.",
      href: "https://www.ansys.com/academic/students",
      cta: "Descargar Ansys Student",
      image: assetUrl("/media/software/ansys-fluent.jpg"),
      vendor: "Ansys",
    },
    {
      phase: "CAM",
      step: "03",
      title: "Fusion",
      subtitle: "Fresado CNC",
      body: "Programa y exporta operaciones de mecanizado. Especialmente útil si ya diseñas el monoplaza en Fusion.",
      href: "https://www.autodesk.com/education/edu-software/overview",
      cta: "Descargar Fusion para estudiantes",
      image: assetUrl("/media/software/fusion-cam.jpg"),
      vendor: "Autodesk",
    },
  ],
};

export const material = {
  title: "Material",
  summary: "Pista, propulsión y componentes oficiales. Fabricados por Denford Ltd y distribuidos en España por MADCUP.",
  heroHeadline: "Todo lo que necesita tu escudería",
  paragraphs: [
    "Los materiales de STEM Racing los fabrica Denford Ltd. Fundación MADCUP es el distribuidor oficial en España.",
    "Cualquier pedido hecho en la web de Denford se redirige a MADCUP. Para precios, plazos o pedidos de equipo, escribe a tienda@madcup.es.",
  ],
  points: [
    {
      label: "01",
      title: "Fabricante oficial",
      body: "Denford Ltd produce el material homologado de la competición STEM Racing.",
    },
    {
      label: "02",
      title: "Distribución en España",
      body: "MADCUP gestiona pedidos, envíos y soporte comercial en territorio nacional.",
    },
    {
      label: "03",
      title: "Pedido canalizado",
      body: "Si compras en denford.com, el pedido acaba en MADCUP. Un solo interlocutor.",
    },
  ],
  nextSteps: [
    { label: "Consultar reglamentos", href: "/competicion/descargas", hint: "Piezas y dimensiones" },
    { label: "Centros de fabricación", href: "/centros-de-fabricacion", hint: "CNC y fresado" },
    { label: "Software de diseño", href: "/software", hint: "CAD · CFD · CAM" },
  ],
  shop: "https://tienda.fundacionmadcup.org",
  shopLabel: "Tienda STEM Racing",
  email: "mailto:tienda@madcup.es?subject=Stem%20Racing%20Spain.%20Compra%20de%20materiales",
  emailLabel: "tienda@madcup.es",
};

export const centros = {
  title: "Centros de fabricación",
  summary: "Red de centros donde los equipos pueden fabricar sus monoplazas.",
  items: [
    { title: "Universidad Europea", body: "Campus de Villaviciosa de Odón." },
    { title: "Universidad Europea", body: "María de Molina 39, Madrid." },
    { title: "Rural Lab", body: "Venturada." },
    { title: "Rural Lab", body: "Chinchón." },
    { title: "Rural Lab", body: "San Martín de Valdeiglesias." },
  ],
};

// Perfiles resumidos a partir de research/pages/embajadores.live.md.
export const embajadores = [
  {
    name: "Luis Isasi Sánchez",
    area: "Dirección de carrera",
    role: "Profesor en la Universidad Carlos III de Madrid y asesor técnico de GT Sport",
    bio: "Luis combina las clases de ingeniería mecánica con más de 25 años en los circuitos. En GT Sport ha asesorado a los campeonatos GT y Euroformula Open.",
    story: "Su trabajo abarca tres facetas de una carrera. Como comisario técnico revisa el coche, como comisario deportivo evalúa lo que ocurre en pista y como director de carrera coordina la prueba. También ha dirigido el máster de Ingeniería de Competición de la Universidad Nebrija.",
    image: assetUrl("/media/embajadores/Embajadores_LuisIsasi.jpg"),
  },
  {
    name: "José Santos Pérez",
    area: "Rendimiento en pista",
    role: "Ingeniero de análisis de prestaciones en Porsche AG",
    bio: "José empezó analizando datos en Meycom. Pasó a trabajar a pie de pista en Campos Racing y llegó a la Fórmula 1 con Midland y McLaren, donde se ocupó de las comunicaciones.",
    story: "En las carreras de resistencia ha trabajado con prototipos de Epsilon Euskadi y Porsche, entre ellos el 919 Hybrid. Su especialidad es el análisis de suspensiones y frenos en las categorías LMP1 y LMDh.",
    image: assetUrl("/media/embajadores/Embajadores_JoseSantos.jpg"),
  },
  {
    name: "Pedro Alegre López",
    area: "Aerodinámica",
    role: "Ingeniero industrial especializado en simulación de fluidos",
    bio: "En UAH Motorsport, el equipo de Formula Student de la Universidad de Alcalá, Pedro desarrolló el primer paquete aerodinámico del monoplaza. Diseñó los dos alerones, el fondo plano y el difusor.",
    story: "Para estudiar cómo fluye el aire alrededor del coche, combina el diseño en CATIA con simulaciones en OpenFOAM y ANSYS Fluent. En RGB Racing también ha preparado vehículos en el taller y ha dado apoyo en pista.",
    image: assetUrl("/media/embajadores/Embajadores_PedroAlegre.jpg"),
  },
  {
    name: "Lucía Zamora Gómez",
    area: "Comunicación",
    role: "Responsable de marketing y comunicación en ESADE Motor",
    bio: "Lucía formó parte del primer equipo español campeón de Professional Class en las finales nacionales. Representó a España en dos finales mundiales de STEM Racing, en Arabia Saudí y Singapur.",
    story: "En XISPA dirigió al equipo y en LumiNox se ocupó del desarrollo de negocio. En ESADE Motor ha trabajado en la promoción de eventos con marcas como Porsche y Ducati.",
    image: assetUrl("/media/embajadores/Embajadores_LuciaZamora.jpg"),
  },
  {
    name: "Pablo Herranz Vázquez",
    area: "Diseño del monoplaza",
    role: "Jefe de equipo e ingeniero de diseño en Marrucho’s Racing Team",
    bio: "Pablo sigue cada pieza desde los primeros diseños hasta la fabricación del coche. Su equipo de Baiona quedó tercero de España en Development Class en 2025.",
    story: "En 2026, ya en Professional Class, el equipo recibió el premio Spirit of STEM Racing. En la final mundial de Singapur logró el segundo mejor tiempo de las clasificatorias y ganó el Community & Social Impact Award.",
    image: assetUrl("/media/embajadores/Embajadores_PabloHerranzVazquez.jpg"),
  },
  {
    name: "Diego Ángel Benito Núñez",
    area: "Estructuras",
    role: "Ingeniero mecánico especializado en análisis estructural",
    bio: "Diego empezó simulando la resistencia del chasis en el equipo FSUPV de Formula Student, en Valencia. En tres temporadas pasó de ingeniero de chasis a director técnico.",
    story: "Tras diseñar estructuras metálicas y de materiales compuestos para maquinaria de John Deere, se incorporó a la Red Bull Engineering Academy en 2025. En Red Bull Advanced Technologies ha analizado piezas del hiperdeportivo RB17.",
    image: assetUrl("/media/embajadores/Embajadores_DiegoAngelBenitoNunez.jpg"),
  },
];

export const media = {
  title: "Media",
  summary: "Galerías y vídeos de jornadas, regionales y finales de STEM Racing Spain.",
  galleries: [
    {
      label: "Finales Nacionales 2026 — Flickr",
      href: "https://www.flickr.com/photos/193660362@N07/albums/72177720333785735",
    },
    {
      label: "Finales Regionales Cataluña 2026 — Flickr",
      href: "https://www.flickr.com/photos/193660362@N07/albums/72177720333393323/",
    },
    {
      label: "Finales Regionales Comunidad de Madrid 2025 — Flickr",
      href: "https://www.flickr.com/photos/193660362@N07/albums/72177720326276577/",
    },
    {
      label: "Finales Nacionales 2025 — Flickr",
      href: "https://www.flickr.com/photos/193660362@N07/albums/72177720327265009/",
    },
  ],
  videos: [
    {
      label: "Resumen Finales Nacionales 2026 — YouTube",
      href: "https://www.youtube.com/watch?v=Xadmr7Uk_KQ",
    },
    {
      label: "Presentación STEM Racing Andalucía — Madcup TV",
      href: "https://www.madcup.tv/videos/detail/357966-presentaci%C3%B3n-stem-racing-en-andaluc%C3%ADa-resumen%20",
    },
    {
      label: "Canal oficial YouTube STEM Racing Spain",
      href: "https://www.youtube.com/@STEMRacingSpain/",
    },
  ],
};

export const prensa = {
  title: "Prensa",
  summary: "Notas de prensa y cobertura mediática de STEM Racing Spain.",
  notes: [
    {
      label: "Finales mundiales STEM 2026 — OWLA y Marrucho’s Racing Team",
      href: assetUrl("/recursos/2026/10/NdP-Finales-Mundiales-STEM-2026.pdf"),
    },
    {
      label: "STEM Racing Spain en MADRING Tech Summit 2026",
      href: assetUrl("/recursos/2026/09/NdP-Madrid-Tech-Summit-2026.pdf"),
    },
    {
      label: "Quinta plaza en las finales mundiales de Singapur",
      href: assetUrl("/recursos/2026/08/NdeP-STEM-Quinta-plaza-STEM-RACING-SPAIN-2026.pdf"),
    },
    {
      label: "Finales nacionales 2026 — cuatro equipos a Singapur",
      href: assetUrl("/recursos/2026/08/NdP-STEM-Racing-Spain-Finales-Nacionales-STEM-RACING-SPAIN-2026.pdf"),
    },
    {
      label: "Finales regionales Cataluña 2026",
      href: assetUrl("/recursos/2026/08/NdP-STEM-Racing-Spain-Finales-Regionales-CATALUNA2026.pdf"),
    },
    {
      label: "Finales regionales Andalucía 2026",
      href: assetUrl("/recursos/2026/08/NdP-STEM-Racing-Spain-Finales-Regionales-ANDALUCIA-2026.pdf"),
    },
    {
      label: "Finales regionales Madrid 2026",
      href: assetUrl("/recursos/2026/08/NdP-STEM-Racing-Spain-Finales-Regionales-MADRID-2026.pdf"),
    },
    {
      label: "Acuerdo con Universidad Europea de Madrid",
      href: assetUrl("/recursos/2026/05/STEM-Racing-Spain-y-la-Universidad-Europea-de-Madrid-unen-fuerzas-para-impulsar-el-talento-STEAM.pdf"),
    },
    {
      label: "Acuerdo Fundación RACE y STEM Racing Spain",
      href: assetUrl("/recursos/2026/02/Fundacion-RACE-y-STEM-Racing-Spain-firman-un-acuerdo-de-colaboracion-para-impulsar-el-talento-STEM-en-el-motorsport.pdf"),
    },
    {
      label: "TXM, Industrial Partner de STEM Racing Spain",
      href: assetUrl("/recursos/2025/12/TXM-se-convierte-en-Industrial-Partner-de-STEM-Racing-Spain-tras-la-firma-oficial-del-acuerdo.pdf"),
    },
  ],
};

export const academy = {
  title: "Madcup Academy",
  summary:
    "Plataforma de aprendizaje oficial de MADCUP con guías, videotutoriales y sesiones formativas para STEM Racing.",
  paragraphs: [
    "En Madcup Academy tendrás acceso a guías técnicas, videotutoriales, asesoramiento y sesiones formativas.",
    "La matrícula es opcional e independiente de la inscripción a STEM Racing Spain.",
  ],
  href: "https://academy.fundacionmadcup.org/",
};

export const contacto = {
  title: "Contacto",
  summary: "Habla con el equipo de STEM Racing Spain. Respondemos en un plazo orientativo de 2–3 días laborables.",
  email: "contacto@stemracing.es",
  phone: "(+34) 647 93 45 97",
  phoneHref: "tel:+34647934597",
  responseTime: "2–3 días laborables",
  motives: [
    { value: "participar", label: "Quiero participar" },
    { value: "docente", label: "Soy docente" },
    { value: "centro", label: "Quiero inscribir a mi centro" },
    { value: "patrocinio", label: "Quiero ser patrocinador" },
    { value: "presupuesto", label: "Necesito un presupuesto" },
    { value: "incidencia", label: "Tengo una incidencia" },
    { value: "otros", label: "Otros" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/stemracingspain" },
    { label: "TikTok", href: "https://www.tiktok.com/@stemracingspain" },
    { label: "X", href: "https://x.com/STEMRacingSpain" },
    { label: "YouTube", href: "https://www.youtube.com/@STEMRacingSpain" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61580671378465",
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/stem-racing-spain" },
  ],
};

export const inscribete = {
  title: "Inscríbete",
  summary: "Temporada 2026–27. Cada estudiante y cada responsable necesita su propia cuenta para participar.",
  portal: "https://app.stemracing.es/",
  infoHref: "https://tienda.fundacionmadcup.org/preinscripcion/",
  steps: [
    {
      step: "01",
      title: "Crea tu cuenta gratuita",
      body: "El alta individual es el primer paso. Puedes registrarte aunque aún no tengas equipo.",
    },
    {
      step: "02",
      title: "Forma tu escudería",
      body: "Reúne de 3 a 6 integrantes y repartid diseño, fabricación, marketing y presentación.",
    },
    {
      step: "03",
      title: "El responsable inscribe el equipo",
      body: "La persona adulta responsable formaliza la escudería y gestiona a los integrantes en la plataforma.",
    },
    {
      step: "04",
      title: "Prepara el monoplaza y compite",
      body: "Diseña, fabrica, entrena y llega a las pruebas de tu categoría con el material y el reglamento listos.",
    },
  ],
  costs: [
    {
      title: "Cuenta individual",
      body: "Crear tu cuenta en la plataforma es gratuito.",
      status: "Incluido",
    },
    {
      title: "Inscripción del equipo",
      body: "Tarifa por escudería y categoría. Confirma el importe vigente con la organización.",
      status: "Consultar",
    },
    {
      title: "Materiales oficiales",
      body: "Componentes y kit Denford a través de la tienda MADCUP / STEM Racing.",
      status: "Presupuesto",
    },
    {
      title: "Desplazamientos y logística",
      body: "Viajes a regionales o nacionales: varían según sede y calendario.",
      status: "Variable",
    },
    {
      title: "Patrocinios",
      body: "Los equipos pueden captar apoyo de empresas y centros para cubrir parte del coste.",
      status: "Opcional",
    },
  ],
};
