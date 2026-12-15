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
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

export function MaterialPage() {
  const reduceMotion = useReducedMotion();
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { material } = useContent();

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src={assetUrl("/media/material-hero.jpg")}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.7)_48%,rgba(0,0,0,0.45)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35)_0%,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
        </div>

        <div className="edge-hero relative grid gap-8 py-10 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-14 lg:py-16">
          <div data-enter>
            <motion.p
              {...enter(reduceMotion, 0)}
              className="font-display text-xs tracking-[0.28em] text-brand-gold"
            >
              {ui.pages.materialEyebrow}
            </motion.p>
            <motion.h1
              {...enter(reduceMotion, 0.05)}
              className="mt-3 font-display text-[clamp(2.3rem,4.8vw+0.35rem,4.5rem)] font-extrabold leading-[0.92] text-white"
            >
              {material.heroHeadline}
            </motion.h1>
            <motion.p
              {...enter(reduceMotion, 0.1)}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/88 md:text-lg"
            >
              {material.summary}
            </motion.p>
            <motion.div {...enter(reduceMotion, 0.15)} className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={material.shop}
                target="_blank"
                rel="noreferrer"
                className="speed-shear btn-brand inline-flex items-center gap-2 px-5 py-3 text-sm font-bold tracking-[0.1em]"
              >
                {material.shopLabel}
                <span aria-hidden>↗</span>
              </a>
              <a
                href={material.email}
                className="inline-flex items-center border border-white/40 px-5 py-3 font-display text-sm font-semibold tracking-[0.12em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                {material.emailLabel}
              </a>
            </motion.div>
          </div>

          <motion.div
            {...enter(reduceMotion, 0.12)}
            className="border border-line bg-black/55 p-5 backdrop-blur-[2px] md:p-6"
          >
            <p className="font-display text-[0.7rem] tracking-[0.22em] text-brand-magenta">Canal oficial</p>
            <p className="mt-3 font-display text-2xl font-bold leading-none text-white md:text-3xl">
              Denford → MADCUP
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Fabricación internacional, distribución y atención comercial en España bajo un único contacto.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-line bg-carbon-950">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:min-h-[26rem]">
            <img
              src={assetUrl("/media/material-finish.jpg")}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-[clamp(1.15rem,5.5vw,3.25rem)] py-8 md:py-10">
            <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-magenta">Cómo funciona</p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,2.5vw+0.35rem,2.6rem)] font-bold leading-none text-white">
              Compra homologada, sin atajos
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/80 md:text-[0.95rem]">
              {material.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="edge py-8 md:py-10">
        <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-gold">Cadena de suministro</p>
        <h2 className="mt-2 font-display text-[clamp(1.7rem,2.4vw+0.35rem,2.5rem)] font-bold leading-none text-white">
          Tres pasos claros
        </h2>
        <ol className="mt-6 grid gap-2 md:grid-cols-3">
          {material.points.map((item) => (
            <li key={item.title} className="border border-line bg-carbon-900/70 p-5 md:p-6">
              <p className="font-display text-[0.7rem] tracking-[0.22em] text-brand-magenta">{item.label}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-carbon-900">
        <div className="edge py-8 md:py-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-magenta">Antes de pedir</p>
              <h2 className="mt-2 font-display text-[clamp(1.7rem,2.4vw+0.35rem,2.5rem)] font-bold leading-none text-white">
                Prepara el pedido con criterio
              </h2>
            </div>
            <a
              href={material.shop}
              target="_blank"
              rel="noreferrer"
              className="speed-shear btn-brand inline-flex w-fit items-center gap-2 px-5 py-3 text-sm font-bold tracking-[0.1em]"
            >
              Ir a la tienda
              <span aria-hidden>↗</span>
            </a>
          </div>

          <ul className="mt-6 grid gap-px bg-line sm:grid-cols-3">
            {material.nextSteps.map((item) => (
              <li key={item.href} className="bg-carbon-900">
                <Link
                  to={item.href}
                  className="flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:bg-white/[0.04] md:p-6"
                >
                  <div>
                    <p className="font-display text-[0.65rem] tracking-[0.18em] text-brand-gold">{item.hint}</p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white md:text-2xl">{item.label}</h3>
                  </div>
                  <span className="font-display text-sm tracking-[0.14em] text-white/50">Abrir →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
