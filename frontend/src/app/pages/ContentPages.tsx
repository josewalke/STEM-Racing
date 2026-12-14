import { Questions, Registration } from "../components/Participation";
import { Link, useSearchParams } from "react-router";
import { PageHero } from "../components/PageHero";
import { CardGrid, LinkList, Prose, Section } from "../components/ContentBlocks";
import { assetUrl } from "../lib/asset";
import {
  academy,
  calendario,
  centros,
  contacto,
  desafio,
  descargas,
  inscribete,
  material,
  media,
  prensa,
  software,
  stemRacingSpain,
} from "../data/content";

export function StemRacingSpainPage() {
  return (
    <>
      <PageHero
        eyebrow="STEM Racing Spain"
        title={stemRacingSpain.title}
        summary={stemRacingSpain.summary}
        image={assetUrl("/media/que-es.jpg")}
      />
      <Section title="Qué es">
        <Prose>
          {stemRacingSpain.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
      </Section>
      <Section eyebrow="España" title="Situación y organización">
        <Prose>
          {stemRacingSpain.spain.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
        <div className="mt-8">
          <Link
            to="/competicion/desafio"
            className="btn-brand inline-flex px-5 py-3 font-display text-sm font-bold tracking-[0.1em]"
          >
            Ver el desafío
          </Link>
        </div>
      </Section>
    </>
  );
}

function useFilter(key: string, values: string[]) {
  const [params, setParams] = useSearchParams();
  const current = params.get(key) ?? "";
  function update(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  }
  return [values.includes(current) ? current : "", update] as const;
}

const ages = Array.from({ length: 11 }, (_, i) => String(i + 9));
const categories = ["primary", "entry", "development", "professional"];

export function DesafioPage() {
  const [age, setAge] = useFilter("edad", ages);
  const ranges = [[9, 12], [12, 15], [15, 19]];
  const selected = categories.filter((_, i) => i > 0 && +age >= ranges[i-1][0] && +age <= ranges[i-1][1]);
  const matches = desafio.categories.filter((_, i) => selected.includes(categories[i]));
  const downloads = "/competicion/descargas";
  const destination = selected.length ? downloads + "?categoria=" + selected.join(",") : downloads;
  return (
    <>
      <PageHero
        eyebrow="La competición"
        title={desafio.title}
        summary={desafio.summary}
        image={assetUrl("/media/desafio-top.jpg")}
      />
      <Section title="Categorías">
        <label className="mb-4 flex flex-wrap items-center gap-4">
          Edad orientativa
          <select className="border border-line bg-carbon-900 p-3" value={age} onChange={e => setAge(e.target.value)}>
            <option value="">Todas las categorías</option>
            {ages.map(value => <option key={value} value={value}>{value} años</option>)}
          </select>
        </label>
        <p className="mb-6 text-carbon-200">La edad es orientativa. Consulta las bases antes de elegir categoría.</p>
        <div aria-live="polite">
          <CardGrid key={age} items={age ? matches : desafio.categories} />
        </div>
        <Link className="mt-6 inline-block text-brand-gold underline" to={destination}>Ver los reglamentos</Link>
      </Section>
      <Section eyebrow="Evaluación" title="Seis aspectos">
        <CardGrid items={desafio.aspects} />
      </Section>
      <Section title="¿Quién puede participar?">
        <Prose>
          {desafio.who.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/competicion/inscribete"
            className="btn-brand inline-flex px-5 py-3 font-display text-sm font-bold tracking-[0.1em]"
          >
            Inscríbete ahora
          </Link>
          <Link
            to={destination}
            className="inline-flex border border-line px-5 py-3 font-display text-sm font-bold tracking-[0.1em] text-white hover:border-brand-gold hover:text-brand-gold"
          >
            Descargas
          </Link>
        </div>
      </Section>
    </>
  );
}

export function DescargasPage() {
  const [category, setCategory] = useFilter("categoria", [...categories, "entry,development", "development,professional"]);
  const active = category.split(",");
  function relevant(item: { categories?: string[]; label: string }) {
    return !category || !item.categories || item.categories.some(name => active.includes(name));
  }
  return (
    <>
      <PageHero title={descargas.title} summary={descargas.summary} />
      <div className="edge flex flex-wrap gap-2 pt-10" role="group" aria-label="Filtrar por categoría">
        {["Todas", "Primary", "Entry", "Development", "Professional"].map((name, i) => {
          const value = i ? name.toLowerCase() : "";
          return <button key={name} onClick={() => setCategory(value)} aria-pressed={active.includes(value)}
            className="cursor-pointer border border-line px-4 py-3 text-sm hover:border-brand-gold aria-pressed:bg-brand-gold aria-pressed:text-black">{name}</button>;
        })}
      </div>
      <p className="edge mt-4 text-sm text-carbon-200" aria-live="polite">
        {active.length > 1 && "Tu edad coincide con dos categorías. Puedes elegir una para afinar la búsqueda. "}
        {category ? "Se incluyen también los recursos generales." : "Elige una categoría para ver sus archivos y los recursos generales."}
      </p>
      <div key={category} className="edge grid items-start gap-8 py-9 lg:grid-cols-2">
        <div className="grid gap-8">
          <section>
            <h2 className="mb-4 font-display text-3xl font-bold">Reglamentos y guías</h2>
            <LinkList items={descargas.regs.filter(relevant).map(i => ({ ...i, external: true }))} />
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-bold">Herramientas e inscripción</h2>
            <LinkList items={descargas.tools.map(i => ({ ...i, external: true }))} />
          </section>
        </div>
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">Archivos CAD</h2>
          <LinkList items={descargas.cad.filter(relevant).map(i => ({ ...i, external: true }))} />
        </section>
      </div>
    </>
  );
}

export function CalendarioPage() {
  const [stage, setStage] = useFilter("fase", calendario.groups.map(group => group.title));
  return (
    <>
      <PageHero title={calendario.title} summary={calendario.summary} image={assetUrl("/media/finales-nacionales.jpg")} />
      <label className="edge flex flex-wrap items-center gap-4 pt-10">
        Fase de competición
        <select value={stage} onChange={e => setStage(e.target.value)} className="max-w-full border border-line bg-carbon-900 p-3">
          <option value="">Todas las fases</option>
          {calendario.groups.map(group => <option key={group.title}>{group.title}</option>)}
        </select>
      </label>
      {calendario.groups.filter(group => !stage || group.title === stage).map((group) => (
        <Section key={group.title} title={group.title}>
          <CardGrid key={stage} items={group.items} />
        </Section>
      ))}
    </>
  );
}

export function SoftwarePage() {
  return (
    <>
      <PageHero title={software.title} summary={software.summary} />
      <Section>
        <div className="race-grid grid gap-4 md:grid-cols-2">
          {software.items.map((item) => (
            <article key={item.title} className="border border-line bg-carbon-900/80 p-6">
              <h2 className="font-display text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{item.body}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex text-sm font-semibold text-brand-gold underline decoration-brand-magenta/40 underline-offset-4 hover:decoration-brand-gold"
              >
                {item.cta} ↗
              </a>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

export function MaterialPage() {
  return (
    <>
      <PageHero title={material.title} summary={material.summary} image={assetUrl("/media/carreras.jpg")} />
      <Section>
        <div className="grid items-start gap-9 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Prose>
              {material.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={material.shop}
                target="_blank"
                rel="noreferrer"
                className="btn-brand inline-flex px-5 py-3 font-display text-sm font-bold tracking-[0.1em]"
              >
                Tienda STEM Racing
              </a>
              <a
                href={material.email}
                className="inline-flex border border-line px-5 py-3 font-display text-sm font-bold tracking-[0.1em] text-white hover:border-brand-gold hover:text-brand-gold"
              >
                tienda@madcup.es
              </a>
            </div>
          </div>
          <aside>
            <h2 className="mb-4 font-display text-2xl font-bold">Antes de comprar</h2>
            <LinkList items={[
              { label: "Consultar reglamentos", href: "/competicion/descargas" },
              { label: "Buscar un centro de fabricación", href: "/centros-de-fabricacion" },
              { label: "Revisar el software de diseño", href: "/software" },
            ]} />
          </aside>
        </div>
      </Section>
    </>
  );
}

export function CentrosPage() {
  return (
    <>
      <PageHero title={centros.title} summary={centros.summary} />
      <Section>
        <p className="mb-6 text-carbon-200">Consulta la disponibilidad, las tarifas y el equipamiento con la organización antes de desplazarte.</p>
        {centros.items.map(({ title, body }) => (
          <article key={body} className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-6">
            <div><h2 className="font-display text-2xl font-bold">{title}</h2><p>{body}</p></div>
            <div className="flex flex-wrap gap-5 text-sm text-brand-gold underline underline-offset-4">
              <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(title + " " + body + " España")} target="_blank" rel="noreferrer">Buscar en Maps ↗</a>
              <a href={"mailto:" + contacto.email + "?subject=" + encodeURIComponent("Disponibilidad de " + title + " · " + body)}>Consultar disponibilidad</a>
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}

export function MediaPage() {
  return (
    <>
      <PageHero title={media.title} summary={media.summary} image={assetUrl("/media/finales-nacionales.jpg")} />
      <div className="edge grid gap-8 py-10 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">Fotografías</h2>
          <LinkList items={media.galleries.map(i => ({ ...i, external: true }))} />
        </section>
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">Resúmenes y entrevistas</h2>
          <LinkList items={media.videos.map(i => ({ ...i, external: true }))} />
        </section>
      </div>
    </>
  );
}

export function PrensaPage() {
  return (
    <>
      <PageHero title={prensa.title} summary={prensa.summary} />
      <Section title="Notas de prensa">
        <LinkList items={prensa.notes.map((i) => ({ ...i, external: true }))} />
      </Section>
    </>
  );
}

export function AcademyPage() {
  return (
    <>
      <PageHero title={academy.title} summary={academy.summary} />
      <Section>
        <div className="grid items-start gap-9 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Prose>
              {academy.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
            <a
              href={academy.href}
              target="_blank"
              rel="noreferrer"
              className="btn-brand mt-8 inline-flex px-5 py-3 font-display text-sm font-bold tracking-[0.1em]"
            >
              Ir a Madcup Academy
            </a>
          </div>
          <aside>
            <h2 className="mb-4 font-display text-2xl font-bold">Recursos para el aula</h2>
            <LinkList items={[
              { label: "Elegir categoría", href: "/competicion/desafio" },
              { label: "Descargar guías y archivos CAD", href: "/competicion/descargas" },
              { label: "Planificar la temporada", href: "/competicion/calendario" },
            ]} />
          </aside>
        </div>
      </Section>
    </>
  );
}

export function ContactoPage() {
  return (
    <>
      <PageHero title={contacto.title} summary={contacto.summary} />
      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="border border-line bg-carbon-900/80 p-6">
            <p className="font-display text-sm tracking-[0.2em] text-brand-gold">Correo</p>
            <a
              href={`mailto:${contacto.email}`}
              className="mt-3 block text-lg text-white hover:text-brand-gold"
            >
              {contacto.email}
            </a>
            <p className="mt-8 font-display text-sm tracking-[0.2em] text-brand-magenta">Teléfono</p>
            <a href={contacto.phoneHref} className="mt-3 block text-lg text-white hover:text-brand-gold">
              {contacto.phone}
            </a>
          </div>
          <div>
            <p className="font-display text-sm tracking-[0.2em] text-brand-gold">Redes</p>
            <div className="mt-4">
              <LinkList items={contacto.social.map((i) => ({ ...i, external: true }))} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

export function InscribetePage() {
  return (
    <>
      <PageHero title={inscribete.title} summary={inscribete.summary} />
      <Registration />
      <Questions />
    </>
  );
}
