import { assetUrl } from "../lib/asset";
import { TrackBackdrop } from "./TrackBackdrop";
import { useState } from "react";
import { Link } from "react-router";
import { inscribete, descargas } from "../data/content";

const profiles = [
  {
    label: "Estudiantes", image: assetUrl("/media/que-es.jpg"), title: "Forma tu escudería",
    copy: "Puedes crear tu cuenta aunque todavía no tengas equipo. Reúne de 3 a 6 integrantes y repartid las tareas de diseño, fabricación y comunicación.",
    links: [["Crear mi cuenta", "/competicion/inscribete"], ["Ver las categorías", "/competicion/desafio"]],
  },
  {
    label: "Docentes", image: assetUrl("/media/home-1.jpg"), title: "Lleva la competición al aula",
    copy: "Crea tu cuenta de responsable, registra los equipos y gestiona a sus integrantes. Antes de planificar el curso, revisa el reglamento y las fechas.",
    links: [["Inscribir un equipo", "/competicion/inscribete"], ["Consultar el calendario", "/competicion/calendario"]],
  },
  {
    label: "Familias", image: assetUrl("/media/finales-nacionales.jpg"), title: "Acompaña a tu equipo",
    copy: "Cada estudiante necesita su propia cuenta. Consulta la documentación para tutores y pregunta a la organización por costes, plazos y desplazamientos.",
    links: [["Ver preguntas frecuentes", "/competicion/inscribete#preguntas"], ["Contactar", "/contacto"]],
  },
  {
    label: "Equipos", image: assetUrl("/media/home-2.jpg"), title: "Prepara el monoplaza",
    copy: "Descarga los archivos de diseño de tu categoría, comprueba los requisitos técnicos y localiza un centro de fabricación.",
    links: [["Ver descargas", "/competicion/descargas"], ["Buscar un centro", "/centros-de-fabricacion"]],
  },
  {
    label: "Empresas", image: assetUrl("/media/home-madcup.jpg"), title: "Colabora con STEM Racing",
    copy: "Conoce a las entidades que participan en el programa y habla con la organización sobre propuestas de patrocinio o apoyo técnico.",
    links: [["Ver colaboradores", "/partners"], ["Presentar una propuesta", "/contacto"]],
  },
] as const;

export function Participation() {
  const [selected, setSelected] = useState(0);
  const profile = profiles[selected];
  return (
    <section className="participation relative isolate overflow-hidden border-y border-line bg-carbon-900">
      <TrackBackdrop />
      <div className="edge relative py-10 md:py-14">
        <h2 className="font-display text-4xl font-bold md:text-6xl">Cómo participar</h2>
        <div className="mt-7 flex flex-wrap gap-x-6 border-b border-line" role="group" aria-label="Elige tu perfil">
          {profiles.map(({label}, i) => (
            <button key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}
              className="cursor-pointer border-b-2 border-transparent py-3 font-display text-xl font-bold text-carbon-200 hover:text-white aria-pressed:border-brand-magenta aria-pressed:text-brand-gold">
              {label}
            </button>
          ))}
        </div>
        <div className="mt-9 grid items-center gap-8 md:grid-cols-2">
          <div className="profile-photo relative order-last aspect-[16/9] overflow-hidden md:order-first">
            {profiles.map(({ image, label }, i) => (
              <img key={label} loading="lazy" src={image} alt="" data-current={i === selected}
                className="absolute inset-0 h-full w-full object-cover" />
            ))}
          </div>
          <div aria-live="polite">
            <div className="profile-content" key={profile.label}>
              <h3 className="font-display text-3xl font-bold md:text-4xl">{profile.title}</h3>
              <p className="my-5 max-w-xl leading-relaxed text-carbon-200">{profile.copy}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {profile.links.map(([label, to], i) => (
                  <Link key={to} to={to} className={i ? "py-3 text-sm text-brand-gold underline underline-offset-4" : "btn-brand px-5 py-3 text-sm font-bold"}>{label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const questions = [
  ["¿Necesito un equipo para crear una cuenta?", "Puedes registrarte antes de encontrar equipo. Cada participante necesita su propia cuenta, incluso si su equipo ya está inscrito."],
  ["¿Quién registra al equipo?", "La persona adulta responsable inscribe al equipo y gestiona sus integrantes desde la plataforma."],
  ["¿Qué categoría me corresponde?", "Entry se orienta a edades de 9 a 12 años, Development de 12 a 15 y Professional de 15 a 19. Primary propone un coche de cartón para los más pequeños. Si coinciden dos franjas, consulta las bases de la temporada antes de elegir."],
  ["¿Cuánto cuesta participar?", "Crear la cuenta es gratuito. Para calcular el presupuesto de inscripción, materiales y desplazamientos, consulta las tarifas de tu categoría con la organización."],
  ["¿Qué documentación necesitan las familias?", "En Descargas encontrarás el documento de consentimiento de datos para tutores legales. Confirma con la persona responsable qué documentos necesita tu equipo."],
];

export function Questions() {
  return (
    <section id="preguntas" className="edge py-16">
      <h2 className="mb-6 font-display text-4xl font-bold">Preguntas frecuentes</h2>
      {questions.map(([question, answer]) => (
        <details key={question} className="border-t border-line">
          <summary className="cursor-pointer py-5 font-semibold marker:text-brand-gold">{question}</summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-carbon-200">{answer}</p>
        </details>
      ))}
      <div className="flex flex-wrap gap-6 border-t border-line pt-6 text-brand-gold underline underline-offset-4">
        <a download href={descargas.tools[1].href}>Consentimiento para tutores (DOCX)</a>
        <Link to="/contacto">Hablar con la organización</Link>
      </div>
    </section>
  );
}

export function Registration() {
  return (
    <div className="edge grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 className="font-display text-4xl font-bold">Registro oficial</h2>
        <a href={inscribete.portal} className="btn-brand mt-5 inline-flex px-6 py-4 font-bold">Entrar en la plataforma ↗</a>
        <p className="mt-3 text-sm text-carbon-200">app.stemracing.es · El alta individual no completa la inscripción del equipo.</p>
        <ol className="my-6 list-decimal space-y-3 pl-5 leading-relaxed marker:text-brand-gold">
          <li>Crea tu cuenta gratuita o inicia sesión si ya tienes una.</li>
          <li>Si eres estudiante, regístrate aunque aún no tengas equipo.</li>
          <li>Si eres responsable, inscribe al equipo y gestiona a sus integrantes desde tu cuenta.</li>
        </ol>
      </div>
      <aside className="border-l-2 border-brand-magenta pl-6">
        <h2 className="font-display text-3xl font-bold">¿Aún estás decidiendo?</h2>
        <p className="my-4 leading-relaxed text-carbon-200">Recibe noticias de la competición con la preinscripción de Fundación MADCUP. Esta lista es solo informativa.</p>
        <a className="text-brand-gold underline underline-offset-4" href={inscribete.infoHref}>Recibir información ↗</a>
      </aside>
    </div>
  );
}
