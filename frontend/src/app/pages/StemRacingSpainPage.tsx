import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { assetUrl } from "../lib/asset";
import { useContent } from "../i18n/useContent";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

const enter = (reduceMotion: boolean | null, delay = 0) =>
  reduceMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

const categories = [
  { name: "Primary", range: "5–11 aprox." },
  { name: "Entry", range: "9–12" },
  { name: "Development", range: "12–15" },
  { name: "Professional", range: "15–19" },
] as const;

const pillarImages = [
  "/media/about-race.jpg",
  "/media/home-desafio-2.jpg",
  "/media/about-pitch.jpg",
  "/media/home-desafio-3.jpg",
] as const;

export function StemRacingSpainPage() {
  const reduceMotion = useReducedMotion();
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { stemRacingSpain } = useContent();
  const facts = [
    { value: "9–19", label: ui.about.years },
    { value: "3–6", label: ui.about.team },
    { value: "4", label: ui.about.classes },
    { value: "CO₂", label: ui.about.motor },
  ] as const;

  return (
    <>
      {/* Hero denso: foto siempre visible + copy sin vacío negro */}
      <section className="border-b border-line bg-carbon-950">
        <div className="grid lg:grid-cols-2">
          <div className="relative order-1 min-h-[13rem] sm:min-h-[16rem] lg:order-2 lg:min-h-[28rem]">
            <img
              src={assetUrl("/media/about-race.jpg")}
              alt=""
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="brand-bar absolute inset-x-0 top-0 lg:hidden" />
          </div>

          <div className="order-2 flex flex-col justify-center bg-carbon-950 px-[clamp(1.1rem,5vw,3rem)] py-7 lg:order-1 lg:py-10">
            <div data-enter>
              <motion.div {...enter(reduceMotion, 0)} className="flex items-center gap-2.5">
                <img
                  src={assetUrl("/brand/mark.png")}
                  alt=""
                  width={44}
                  height={44}
                  className="h-9 w-9 object-contain"
                />
                <p className="font-display text-lg font-extrabold leading-none tracking-[0.05em] text-white sm:text-xl">
                  STEM Racing <span className="brand-text">Spain</span>
                </p>
              </motion.div>

              <motion.h1
                {...enter(reduceMotion, 0.04)}
                className="mt-4 font-display text-[clamp(1.9rem,4.5vw+0.2rem,3.35rem)] font-extrabold leading-[0.95] tracking-[0.02em] text-white"
              >
                {stemRacingSpain.heroHeadline}
              </motion.h1>

              <motion.p
                {...enter(reduceMotion, 0.08)}
                className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-[0.95rem]"
              >
                {stemRacingSpain.summary}
              </motion.p>

              <motion.div {...enter(reduceMotion, 0.12)} className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/competicion/desafio"
                  className="speed-shear btn-brand inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold tracking-[0.1em]"
                >
                  {ui.home.ctaChallenge}
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  to="/competicion/inscribete"
                  className="inline-flex items-center border border-white/40 px-4 py-2.5 font-display text-sm font-semibold tracking-[0.12em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  {ui.nav.cta}
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-carbon-900">
        <div className="grid grid-cols-4 divide-x divide-line">
          {facts.map((fact) => (
            <div key={fact.label} className="px-2 py-3 text-center sm:px-3 sm:py-3.5 md:text-left md:px-5">
              <p className="font-display text-[clamp(1.05rem,3.2vw,1.85rem)] font-extrabold leading-none text-white">
                {fact.value}
              </p>
              <p className="mt-1 font-display text-[0.55rem] tracking-[0.14em] text-brand-gold sm:text-[0.65rem]">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-line bg-carbon-950">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[12rem] sm:min-h-[15rem] md:min-h-[22rem]">
            <img
              src={assetUrl("/media/about-hero.jpg")}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
            />
          </div>
          <div className="flex flex-col justify-center px-[clamp(1.1rem,5vw,3rem)] py-7 md:py-9">
            <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-magenta">{ui.nav.about}</p>
            <h2 className="mt-2 font-display text-[clamp(1.55rem,2.2vw+0.4rem,2.35rem)] font-bold leading-[1.05] text-white">
              Un monoplaza. Un equipo. Un proyecto completo.
            </h2>
            <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-white/80">
              {stemRacingSpain.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link
              to="/competicion/material"
              className="mt-4 inline-flex w-fit font-display text-sm font-semibold tracking-[0.12em] text-brand-gold underline-offset-4 hover:underline"
            >
              Ver material técnico →
            </Link>
          </div>
        </div>
      </section>

      <section className="edge py-7 md:py-9">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-gold">El proyecto</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.55rem,2.2vw+0.4rem,2.35rem)] font-bold leading-none text-white">
              Más allá de la velocidad
            </h2>
          </div>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {stemRacingSpain.pillars.map((item, i) => (
            <li key={item.title} className="group relative min-h-[11.5rem] overflow-hidden border border-line sm:min-h-[13rem]">
              <img
                src={assetUrl(pillarImages[i])}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/20" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-display text-[0.6rem] tracking-[0.18em] text-brand-magenta">{item.label}</p>
                <h3 className="mt-1 font-display text-sm font-bold text-white sm:text-base">{item.title}</h3>
                <p className="mt-1 hidden text-xs leading-snug text-white/75 sm:block">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden border-y border-line">
        <img
          src={assetUrl("/media/about-pitch.jpg")}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-black/78" />
        <div className="edge relative grid gap-5 py-7 md:grid-cols-[1.25fr_0.75fr] md:items-center md:py-9">
          <div>
            <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-gold">España</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.55rem,2.4vw+0.3rem,2.4rem)] font-bold leading-none text-white">
              Organizado por Fundación MADCUP
            </h2>
            <div className="mt-3.5 space-y-2 text-sm leading-relaxed text-white/85">
              {stemRacingSpain.spain.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-1">
            <Link
              to="/competicion/calendario"
              className="btn-brand inline-flex items-center justify-center px-3 py-2.5 text-center text-xs font-bold tracking-[0.08em] sm:text-sm"
            >
              Calendario
            </Link>
            <Link
              to="/partners"
              className="inline-flex items-center justify-center border border-white/40 px-3 py-2.5 text-center font-display text-xs font-semibold tracking-[0.1em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold sm:text-sm"
            >
              Partners
            </Link>
            <Link
              to="/embajadores"
              className="inline-flex items-center justify-center border border-white/40 px-3 py-2.5 text-center font-display text-xs font-semibold tracking-[0.1em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold sm:text-sm"
            >
              Embajadores
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-carbon-900">
        <div className="edge py-7 md:py-9">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-magenta">Siguiente paso</p>
              <h2 className="mt-1.5 font-display text-[clamp(1.55rem,2.2vw+0.4rem,2.35rem)] font-bold leading-none text-white">
                Elige categoría
              </h2>
            </div>
            <Link
              to="/competicion/desafio"
              className="speed-shear btn-brand inline-flex shrink-0 items-center gap-1.5 px-4 py-2.5 text-xs font-bold tracking-[0.1em] sm:text-sm"
            >
              Desafío
              <span aria-hidden>→</span>
            </Link>
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
            {categories.map((cat) => (
              <li key={cat.name} className="bg-carbon-900">
                <Link
                  to="/competicion/desafio"
                  className="flex h-full flex-col justify-between gap-3 p-3.5 transition-colors hover:bg-white/[0.04] sm:p-4"
                >
                  <div>
                    <p className="font-display text-[0.6rem] tracking-[0.16em] text-brand-gold">{cat.range}</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">{cat.name}</h3>
                  </div>
                  <span className="font-display text-[0.65rem] tracking-[0.12em] text-white/50">Ver →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
