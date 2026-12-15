import { Questions, Registration } from "../components/Participation";
import { Link, useSearchParams } from "react-router";
import { BrandSelect } from "../components/BrandSelect";
import { ContactForm } from "../components/ContactForm";
import { PageHero } from "../components/PageHero";
import { CardGrid, LinkList, Prose, Section } from "../components/ContentBlocks";
import { assetUrl } from "../lib/asset";
import { useContent } from "../i18n/useContent";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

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
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { desafio } = useContent();
  const [age, setAge] = useFilter("edad", ages);
  const ranges = [[9, 12], [12, 15], [15, 19]];
  const selected = categories.filter((_, i) => i > 0 && +age >= ranges[i - 1][0] && +age <= ranges[i - 1][1]);
  const matches = desafio.categories.filter((_, i) => selected.includes(categories[i]));
  const downloads = "/competicion/descargas";
  const destination = selected.length ? downloads + "?categoria=" + selected.join(",") : downloads;
  return (
    <>
      <PageHero
        eyebrow={ui.pages.competition}
        title={desafio.title}
        summary={desafio.summary}
        image={assetUrl("/media/desafio-top.jpg")}
      />
      <Section title={ui.pages.categories}>
        <BrandSelect
          className="mb-4"
          label={ui.pages.ageLabel}
          value={age}
          onChange={setAge}
          options={[
            { value: "", label: ui.pages.allCategories },
            ...ages.map((value) => ({ value, label: `${value} ${ui.pages.years}` })),
          ]}
        />
        <p className="mb-6 text-carbon-200">{ui.pages.ageNote}</p>
        <div aria-live="polite">
          <CardGrid key={age} items={age ? matches : [...desafio.categories]} />
        </div>
        <Link className="mt-6 inline-block text-brand-gold underline" to={destination}>
          {ui.pages.seeRegs}
        </Link>
      </Section>
      <Section eyebrow={ui.pages.evaluation} title={ui.pages.sixAspects}>
        <CardGrid items={[...desafio.aspects]} />
      </Section>
      <Section title={ui.pages.whoCan}>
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
            {ui.pages.registerNow}
          </Link>
          <Link
            to={destination}
            className="inline-flex border border-line px-5 py-3 font-display text-sm font-bold tracking-[0.1em] text-white hover:border-brand-gold hover:text-brand-gold"
          >
            {ui.nav.downloads}
          </Link>
        </div>
      </Section>
    </>
  );
}

export function DescargasPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { descargas } = useContent();
  const [category, setCategory] = useFilter("categoria", [
    ...categories,
    "entry,development",
    "development,professional",
  ]);
  const active = category.split(",");
  function relevant(item: { categories?: string[]; label: string }) {
    return !category || !item.categories || item.categories.some((name) => active.includes(name));
  }
  return (
    <>
      <PageHero title={descargas.title} summary={descargas.summary} />
      <div className="edge flex flex-wrap gap-2 pt-10" role="group" aria-label={ui.pages.filterCategory}>
        {[ui.pages.all, "Primary", "Entry", "Development", "Professional"].map((name, i) => {
          const value = i ? name.toLowerCase() : "";
          return (
            <button
              key={name}
              onClick={() => setCategory(value)}
              aria-pressed={active.includes(value)}
              className="cursor-pointer border border-line px-4 py-3 text-sm hover:border-brand-gold aria-pressed:bg-brand-gold aria-pressed:text-black"
            >
              {name}
            </button>
          );
        })}
      </div>
      <p className="edge mt-4 text-sm text-carbon-200" aria-live="polite">
        {active.length > 1 && ui.pages.dualCat}
        {category ? ui.pages.filtered : ui.pages.pickCat}
      </p>
      <div key={category} className="edge grid items-start gap-8 py-9 lg:grid-cols-2">
        <div className="grid gap-8">
          <section>
            <h2 className="mb-4 font-display text-3xl font-bold">{ui.pages.regsGuides}</h2>
            <LinkList items={descargas.regs.filter(relevant).map((i) => ({ ...i, external: true }))} />
          </section>
          <section>
            <h2 className="mb-4 font-display text-3xl font-bold">{ui.pages.toolsSignup}</h2>
            <LinkList items={descargas.tools.map((i) => ({ ...i, external: true }))} />
          </section>
        </div>
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">{ui.pages.cadFiles}</h2>
          <LinkList items={descargas.cad.filter(relevant).map((i) => ({ ...i, external: true }))} />
        </section>
      </div>
    </>
  );
}

export function CalendarioPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { calendario } = useContent();
  const [stage, setStage] = useFilter(
    "fase",
    calendario.groups.map((group) => group.title),
  );
  return (
    <>
      <PageHero
        title={calendario.title}
        summary={calendario.summary}
        image={assetUrl("/media/finales-nacionales.jpg")}
      />
      <div className="edge pt-10">
        <BrandSelect
          label={ui.pages.stageLabel}
          value={stage}
          onChange={setStage}
          options={[
            { value: "", label: ui.pages.allStages },
            ...calendario.groups.map((group) => ({ value: group.title, label: group.title })),
          ]}
        />
      </div>
      {calendario.groups
        .filter((group) => !stage || group.title === stage)
        .map((group) => (
          <Section key={group.title} title={group.title}>
            <CardGrid key={stage} items={[...group.items]} />
          </Section>
        ))}
    </>
  );
}

export function CentrosPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { centros, contacto } = useContent();
  return (
    <>
      <PageHero title={centros.title} summary={centros.summary} />
      <Section>
        <p className="mb-6 text-carbon-200">{ui.pages.centersNote}</p>
        {centros.items.map(({ title, body }) => (
          <article
            key={body}
            className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-6"
          >
            <div>
              <h2 className="font-display text-2xl font-bold">{title}</h2>
              <p>{body}</p>
            </div>
            <div className="flex flex-wrap gap-5 text-sm text-brand-gold underline underline-offset-4">
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(title + " " + body + " España")
                }
                target="_blank"
                rel="noreferrer"
              >
                {ui.pages.maps}
              </a>
              <a
                href={
                  "mailto:" +
                  contacto.email +
                  "?subject=" +
                  encodeURIComponent("Disponibilidad de " + title + " · " + body)
                }
              >
                {ui.pages.availability}
              </a>
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}

export function MediaPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { media } = useContent();
  return (
    <>
      <PageHero
        title={media.title}
        summary={media.summary}
        image={assetUrl("/media/finales-nacionales.jpg")}
      />
      <div className="edge grid gap-8 py-10 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">{ui.pages.photos}</h2>
          <LinkList items={media.galleries.map((i) => ({ ...i, external: true }))} />
        </section>
        <section>
          <h2 className="mb-4 font-display text-3xl font-bold">{ui.pages.videos}</h2>
          <LinkList items={media.videos.map((i) => ({ ...i, external: true }))} />
        </section>
      </div>
    </>
  );
}

export function PrensaPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { prensa } = useContent();
  return (
    <>
      <PageHero title={prensa.title} summary={prensa.summary} />
      <Section title={ui.pages.pressNotes}>
        <LinkList items={prensa.notes.map((i) => ({ ...i, external: true }))} />
      </Section>
    </>
  );
}

export function AcademyPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { academy } = useContent();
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
              {ui.pages.goAcademy}
            </a>
          </div>
          <aside>
            <h2 className="mb-4 font-display text-2xl font-bold">{ui.pages.classroom}</h2>
            <LinkList
              items={[
                { label: ui.pages.pickCategory, href: "/competicion/desafio" },
                { label: ui.pages.downloadGuides, href: "/competicion/descargas" },
                { label: ui.pages.planSeason, href: "/competicion/calendario" },
              ]}
            />
          </aside>
        </div>
      </Section>
    </>
  );
}

export function ContactoPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { contacto } = useContent();
  return (
    <>
      <PageHero title={contacto.title} summary={contacto.summary} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border border-line bg-carbon-900/80 p-6 md:p-8">
            <p className="font-display text-sm tracking-[0.2em] text-brand-magenta">{ui.pages.writeUs}</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">{ui.pages.tellUs}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{ui.pages.formLead}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <div className="grid gap-6">
            <div className="border border-line bg-carbon-900/80 p-6">
              <p className="font-display text-sm tracking-[0.2em] text-brand-gold">{ui.pages.mail}</p>
              <a
                href={`mailto:${contacto.email}`}
                className="mt-3 block text-lg text-white hover:text-brand-gold"
              >
                {contacto.email}
              </a>
              <p className="mt-8 font-display text-sm tracking-[0.2em] text-brand-magenta">
                {ui.pages.phone}
              </p>
              <a href={contacto.phoneHref} className="mt-3 block text-lg text-white hover:text-brand-gold">
                {contacto.phone}
              </a>
              <p className="mt-6 text-sm text-white/60">
                {ui.pages.responseLabel}{" "}
                <span className="text-brand-gold">{contacto.responseTime}</span>
              </p>
            </div>
            <div className="border border-line bg-carbon-900/80 p-6">
              <p className="font-display text-sm tracking-[0.2em] text-brand-gold">{ui.pages.social}</p>
              <div className="mt-4">
                <LinkList items={contacto.social.map((i) => ({ ...i, external: true }))} />
              </div>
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
      <InscribeteHero />
      <Registration />
      <Questions />
    </>
  );
}

function InscribeteHero() {
  const { inscribete } = useContent();
  return <PageHero title={inscribete.title} summary={inscribete.summary} />;
}
