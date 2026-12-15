import { assetUrl } from "../lib/asset";
import { TrackBackdrop } from "./TrackBackdrop";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useContent } from "../i18n/useContent";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

const profileImages = [
  assetUrl("/media/que-es.jpg"),
  assetUrl("/media/home-1.jpg"),
  assetUrl("/media/finales-nacionales.jpg"),
  assetUrl("/media/home-2.jpg"),
  assetUrl("/media/home-madcup.jpg"),
] as const;

export function Participation() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const profiles = useMemo(
    () =>
      ui.participation.profiles.map((profile, i) => ({
        ...profile,
        image: profileImages[i],
      })),
    [ui.participation.profiles],
  );
  const [selected, setSelected] = useState(0);
  const profile = profiles[selected];

  return (
    <section className="participation relative isolate overflow-hidden border-y border-line bg-carbon-900">
      <TrackBackdrop />
      <div className="edge relative py-10 md:py-14">
        <h2 className="font-display text-4xl font-bold md:text-6xl">{ui.participation.title}</h2>
        <div
          className="mt-7 flex flex-wrap gap-x-6 border-b border-line"
          role="group"
          aria-label={ui.participation.choose}
        >
          {profiles.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className="cursor-pointer border-b-2 border-transparent py-3 font-display text-xl font-bold text-carbon-200 hover:text-white aria-pressed:border-brand-magenta aria-pressed:text-brand-gold"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-9 grid items-center gap-8 md:grid-cols-2">
          <div className="profile-photo relative order-last aspect-[16/9] overflow-hidden md:order-first">
            {profiles.map(({ image, label }, i) => (
              <img
                key={label}
                loading="lazy"
                src={image}
                alt=""
                data-current={i === selected}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ))}
          </div>
          <div aria-live="polite">
            <div className="profile-content" key={profile.label}>
              <h3 className="font-display text-3xl font-bold md:text-4xl">{profile.title}</h3>
              <p className="my-5 max-w-xl leading-relaxed text-carbon-200">{profile.copy}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {profile.links.map(([label, to], i) => (
                  <Link
                    key={to}
                    to={to}
                    className={
                      i
                        ? "py-3 text-sm text-brand-gold underline underline-offset-4"
                        : "btn-brand px-5 py-3 text-sm font-bold"
                    }
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { descargas } = useContent();

  return (
    <section id="preguntas" className="edge py-12 md:py-16">
      <h2 className="mb-6 font-display text-3xl font-bold md:text-4xl">{ui.faq.title}</h2>
      {ui.faq.items.map(([question, answer]) => (
        <details key={question} className="border-t border-line">
          <summary className="cursor-pointer py-5 text-base font-semibold marker:text-brand-gold md:text-lg">
            {question}
          </summary>
          <p className="max-w-3xl pb-6 text-base leading-relaxed text-carbon-200">{answer}</p>
        </details>
      ))}
      <div className="flex flex-wrap gap-6 border-t border-line pt-6 text-brand-gold underline underline-offset-4">
        <a download href={descargas.tools[1].href}>
          {ui.faq.consent}
        </a>
        <Link to="/contacto">{ui.faq.talk}</Link>
      </div>
    </section>
  );
}

export function Registration() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { inscribete } = useContent();

  return (
    <>
      <section className="edge py-10 md:py-12">
        <p className="font-display text-sm tracking-[0.28em] text-brand-gold">{ui.registration.journey}</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
          {ui.registration.stepsTitle}
        </h2>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {inscribete.steps.map((item) => (
            <li key={item.step} className="border border-line bg-carbon-900/70 p-5">
              <p className="font-display text-xs tracking-[0.22em] text-brand-magenta">{item.step}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-carbon-900">
        <div className="edge grid gap-6 py-10 md:grid-cols-2 md:py-12">
          <article className="border border-line bg-carbon-950/80 p-6 md:p-7">
            <p className="font-display text-xs tracking-[0.22em] text-brand-gold">
              {ui.registration.students}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
              {ui.registration.createAccount}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
              {ui.registration.createCopy}
            </p>
            <a
              href={inscribete.portal}
              className="btn-brand mt-6 inline-flex px-5 py-3 text-sm font-bold"
              target="_blank"
              rel="noreferrer"
            >
              {ui.registration.enterPlatform}
            </a>
          </article>
          <article className="border border-line bg-carbon-950/80 p-6 md:p-7">
            <p className="font-display text-xs tracking-[0.22em] text-brand-magenta">
              {ui.registration.adults}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
              {ui.registration.registerTeam}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
              {ui.registration.registerCopy}
            </p>
            <a
              href={inscribete.portal}
              className="mt-6 inline-flex border border-white/40 px-5 py-3 font-display text-sm font-semibold tracking-[0.12em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              target="_blank"
              rel="noreferrer"
            >
              {ui.registration.adultsAccess}
            </a>
          </article>
        </div>
      </section>

      <section id="costes" className="edge py-10 md:py-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.28em] text-brand-magenta">
              {ui.registration.budget}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
              {ui.registration.costsTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
              {ui.registration.costsLead}
            </p>
          </div>
          <Link
            to="/contacto?motivo=participar"
            className="btn-brand inline-flex w-fit px-5 py-3 text-sm font-bold"
          >
            {ui.registration.askQuote}
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {inscribete.costs.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 py-5 md:grid-cols-[minmax(0,14rem)_1fr_auto] md:items-baseline md:gap-6"
            >
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/70 md:text-base">{item.body}</p>
              <span className="font-display text-xs tracking-[0.18em] text-brand-gold">{item.status}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/60">
          {ui.registration.infoOnly}{" "}
          <a className="text-brand-gold underline underline-offset-4" href={inscribete.infoHref}>
            {ui.registration.infoLink}
          </a>
        </p>
      </section>
    </>
  );
}
