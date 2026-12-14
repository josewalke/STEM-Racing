import { PartnerStrip } from "../components/PartnerStrip";
import { SeasonTimeline } from "../components/SeasonTimeline";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { lazy, Suspense, useEffect, useState } from "react";
import { Participation, Questions } from "../components/Participation";
import { assetUrl } from "../lib/asset";

const HeroCarAssembly = lazy(async () => ({
  default: (await import("../components/HeroCarAssembly")).HeroCarAssembly,
}));

const seasonStats = [
  { value: "9–19", label: "Edad" },
  { value: "3–6", label: "Integrantes" },
  { value: "2027", label: "Temporada" },
] as const;

const enter = (reduceMotion: boolean | null, delay = 0) =>
  reduceMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

export function HomePage() {
  const reduceMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const screen = window.matchMedia("(min-width: 64rem)");
    const update = () => setDesktop(screen.matches);
    update();
    screen.addEventListener("change", update);
    return () => screen.removeEventListener("change", update);
  }, []);
  const playVideo = desktop && !reduceMotion;

  return (
    <>
      <section className="home-hero relative isolate h-[calc(100svh-var(--site-header-h))] max-h-[calc(100svh-var(--site-header-h))] min-h-[39rem] lg:min-h-[42rem] overflow-hidden">
        <div className="absolute inset-0">
          {playVideo ? (
            <video aria-hidden="true"
              className="h-full w-full scale-[1.04] object-cover object-[68%_center]"
              autoPlay
              muted
              loop
              playsInline
              poster={assetUrl("/media/hero-poster.jpg")}
              preload="metadata"
            >
              <source src={assetUrl("/media/intro.mp4")} type="video/mp4" />
            </video>
          ) : (
            <img className="h-full w-full object-cover object-[68%_center]" src={assetUrl("/media/hero-poster.jpg")} alt="" fetchPriority="high" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.62)_42%,rgba(0,0,0,0.28)_68%,rgba(0,0,0,0.45)_100%)]" />
          <div className="absolute inset-0 bg-black/35 lg:hidden" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,transparent_22%,transparent_58%,rgba(0,0,0,0.88)_100%)]" />
        </div>

        <div className="edge-hero relative flex h-full min-h-0 flex-col py-6 md:py-8">
          <div
            data-enter
            className="grid min-h-0 flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-16"
          >
            {/* Izquierda: titular + CTAs */}
            <div className="relative z-20 max-w-[40rem] xl:max-w-[46rem]">
              <motion.div {...enter(reduceMotion, 0)} className="flex items-center gap-3 md:gap-4">
                <img
                  src={assetUrl("/brand/mark.png")}
                  alt=""
                  width={72}
                  height={72}
                  className="h-11 w-11 shrink-0 object-contain md:h-12 md:w-12 lg:h-14 lg:w-14"
                />
                <div>
                  <p className="font-display text-[0.68rem] font-semibold tracking-[0.34em] text-brand-gold md:text-xs">
                    STEM Racing Spain — Temporada 2027
                  </p>
                  <p className="mt-1 font-display text-[clamp(1.5rem,2.8vw+0.6rem,2.85rem)] font-extrabold leading-none tracking-[0.06em] text-white">
                    STEM Racing <span className="brand-text">Spain</span>
                  </p>
                </div>
              </motion.div>

              <motion.h1
                {...enter(reduceMotion, 0.1)}
                className="mt-7 flex flex-col font-display text-[clamp(2.4rem,5.5vw+1rem,6.5rem)] font-extrabold leading-[0.92] tracking-[0.02em] text-white md:mt-9 md:flex-row md:flex-wrap md:gap-x-[0.32em]"
              >
                <span>Diseña.</span>
                <span>Fabrica.</span>
                <span className="brand-text">Compite.</span>
              </motion.h1>

              <motion.p
                {...enter(reduceMotion, 0.2)}
                className="mt-5 max-w-lg text-base leading-relaxed text-white md:mt-6 md:text-lg"
              >
                Diseña y fabrica un monoplaza a escala con tu equipo. Compite en pista y presenta tu proyecto ante el jurado.
              </motion.p>

              <motion.div
                {...enter(reduceMotion, 0.28)}
                className="mt-7 flex flex-wrap items-center gap-3 md:mt-9"
              >
                <Link
                  to="/competicion/inscribete"
                  className="speed-shear btn-brand inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold tracking-[0.12em] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Inscríbete
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  to="/competicion/desafio"
                  className="inline-flex items-center border border-white/25 px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-white transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-brand-gold hover:text-brand-gold"
                >
                  Descubre el desafío
                </Link>
              </motion.div>
            </div>

            {/* Derecha: monoplaza 3D (canvas ancho para no recortar alerones) */}
            <motion.div
              {...enter(reduceMotion, 0.18)}
              className="relative z-10 hidden min-h-0 w-full self-stretch overflow-visible lg:block"
            >
              {desktop && (
                <Suspense fallback={null}>
                  <HeroCarAssembly reducedMotion={reduceMotion} />
                </Suspense>
              )}
            </motion.div>
          </div>

          {/* Inferior: datos de competición */}
          <motion.div
            {...enter(reduceMotion, 0.35)}
            className="season-stats relative z-20 mt-auto grid grid-cols-3 gap-4 border-t border-white/15 pt-5 text-center md:gap-10 md:pt-6"
          >
            {seasonStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] font-extrabold leading-none tracking-wide text-white">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-display text-[0.65rem] tracking-[0.28em] text-brand-gold md:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <PartnerStrip />
      <Participation />

      <section className="season-scene relative min-h-[70vh] overflow-hidden">
        <img
          loading="lazy" src={assetUrl("/media/desafio-top.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-carbon-950/70" />
        <div className="edge relative flex min-h-[70vh] flex-col justify-end py-16 md:py-20">
          <p className="font-display text-sm tracking-[0.28em] text-brand-gold">Temporada 2027</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-none text-white md:text-6xl">
            De las primeras pruebas a la final
          </h2>
          <SeasonTimeline />
          <p className="mt-5 text-sm text-carbon-200">Sedes provisionales. Consulta las actualizaciones antes de viajar.</p>
          <div className="mt-8">
            <Link
              to="/competicion/calendario"
              className="btn-brand inline-flex items-center px-6 py-3.5 text-sm font-bold tracking-wide transition-transform duration-200 hover:-translate-y-0.5"
            >
              Consultar calendario
            </Link>
          </div>
        </div>
      </section>

      <Questions />

      <section className="edge grid gap-8 py-20 md:grid-cols-2 md:gap-6 md:py-28">
        <Link
          to="/competicion/desafio"
          className="group relative min-h-[320px] overflow-hidden border border-line"
        >
          <img
            loading="lazy" src={assetUrl("/media/carreras.jpg")}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <p className="font-display text-xs tracking-[0.25em] text-brand-magenta">Competición</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-white">El desafío</h3>
          </div>
        </Link>
        <Link
          to="/media"
          className="group relative min-h-[320px] overflow-hidden border border-line"
        >
          <img
            loading="lazy" src={assetUrl("/media/finales-nacionales.jpg")}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <p className="font-display text-xs tracking-[0.25em] text-brand-gold">Comunicación</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-white">Media</h3>
          </div>
        </Link>
      </section>
    </>
  );
}
