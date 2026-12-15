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
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

export function SoftwarePage() {
  const reduceMotion = useReducedMotion();
  const { locale } = useLocale();
  const ui = getUi(locale);
  const { software } = useContent();

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src={assetUrl("/media/software/fusion-cad.jpg")}
            alt=""
            fetchPriority="high"
            className="h-full w-full scale-[1.02] object-cover object-[center_35%] opacity-40"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,#000_0%,rgba(0,0,0,0.88)_42%,rgba(0,0,0,0.72)_100%)]" />
        </div>

        <div className="edge-hero relative grid gap-8 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-14 lg:py-16">
          <div data-enter>
            <motion.p
              {...enter(reduceMotion, 0)}
              className="font-display text-xs tracking-[0.28em] text-brand-gold"
            >
              {ui.pages.softwareEyebrow}
            </motion.p>
            <motion.h1
              {...enter(reduceMotion, 0.05)}
              className="mt-3 font-display text-[clamp(2.4rem,5vw+0.4rem,4.75rem)] font-extrabold leading-[0.92] text-white"
            >
              {software.title}
            </motion.h1>
            <motion.p
              {...enter(reduceMotion, 0.1)}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              {software.summary}
            </motion.p>
          </div>

          <motion.ol
            {...enter(reduceMotion, 0.14)}
            className="grid grid-cols-3 gap-px border border-line bg-line"
          >
            {software.pipeline.map((item) => (
              <li key={item.step} className="bg-carbon-950/90 px-3 py-4 md:px-4 md:py-5">
                <p className="font-display text-[0.65rem] tracking-[0.22em] text-brand-magenta">{item.step}</p>
                <p className="mt-2 font-display text-lg font-bold text-white md:text-xl">{item.label}</p>
                <p className="mt-1 font-display text-xs tracking-[0.16em] text-brand-gold">{item.tool}</p>
              </li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="border-b border-line">
        {software.items.map((item, index) => {
          const reverse = index % 2 === 1;
          return (
            <article
              key={`${item.phase}-${item.title}-${item.subtitle}`}
              className={`grid border-b border-line last:border-b-0 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:min-h-[24rem]">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
              </div>

              <div className="flex flex-col justify-center px-[clamp(1.15rem,5.5vw,3.25rem)] py-8 md:py-10">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-display text-[0.7rem] tracking-[0.24em] text-brand-magenta">
                    {item.step} · {item.phase}
                  </p>
                  <span className="font-display text-[0.65rem] tracking-[0.18em] text-white/45">
                    {item.vendor}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[clamp(1.85rem,2.6vw+0.4rem,2.85rem)] font-bold leading-none text-white">
                  {item.title}
                </h2>
                <p className="mt-2 font-display text-sm tracking-[0.14em] text-brand-gold md:text-base">
                  {item.subtitle}
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/78 md:text-base">{item.body}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="speed-shear btn-brand mt-6 inline-flex w-fit items-center gap-2 px-5 py-3 text-sm font-bold tracking-[0.1em]"
                >
                  {item.cta}
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="bg-carbon-900">
        <div className="edge flex flex-col gap-5 py-9 md:flex-row md:items-end md:justify-between md:py-11">
          <div className="max-w-2xl">
            <p className="font-display text-[0.7rem] tracking-[0.26em] text-brand-magenta">Siguiente paso</p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,2.4vw+0.35rem,2.55rem)] font-bold leading-none text-white">
              Del archivo digital al monoplaza
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
              Cuando el diseño esté listo, revisa los centros de fabricación y el material oficial de la temporada.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/centros-de-fabricacion"
              className="btn-brand inline-flex items-center px-5 py-3 text-sm font-bold tracking-[0.1em]"
            >
              Centros de fabricación
            </Link>
            <Link
              to="/competicion/material"
              className="inline-flex items-center border border-white/35 px-5 py-3 font-display text-sm font-semibold tracking-[0.12em] text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              Material
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
