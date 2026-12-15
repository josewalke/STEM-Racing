import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useLocale } from "../i18n/LocaleProvider";
import { assetUrl } from "../lib/asset";
import { LocaleCar } from "./LocaleCar";

/** Enter until fully covered → swap locale → exit. */
const ENTER_MS = 900;
const HOLD_MS = 220;
const EXIT_MS = 900;

type Phase = "enter" | "hold" | "exit";

export function LocaleWipe() {
  const { pendingLocale, applyPendingLocale, finishLocaleTransition } = useLocale();
  const reduceMotion = useReducedMotion();
  const active = pendingLocale !== null;
  const goRight = pendingLocale === "en";
  const [phase, setPhase] = useState<Phase>("enter");

  useEffect(() => {
    if (!active) {
      setPhase("enter");
      return;
    }

    if (reduceMotion) {
      applyPendingLocale();
      finishLocaleTransition();
      return;
    }

    setPhase("enter");

    const covered = window.setTimeout(() => {
      applyPendingLocale();
      setPhase("hold");
    }, ENTER_MS);

    const leave = window.setTimeout(() => {
      setPhase("exit");
    }, ENTER_MS + HOLD_MS);

    const done = window.setTimeout(() => {
      finishLocaleTransition();
    }, ENTER_MS + HOLD_MS + EXIT_MS + 40);

    return () => {
      window.clearTimeout(covered);
      window.clearTimeout(leave);
      window.clearTimeout(done);
    };
  }, [active, reduceMotion, pendingLocale, applyPendingLocale, finishLocaleTransition]);

  if (reduceMotion) return null;

  // Strip is wide enough that the curtain alone can fill the viewport.
  // goRight: [curtain][car] — covered when left edge ≈ 0 (curtain fills screen, car on the right rim).
  // goLeft:  [car][curtain] — covered when right edge ≈ 100vw.
  const start = goRight ? "-150vw" : "100vw";
  const covered = goRight ? "-8vw" : "-42vw";
  const end = goRight ? "100vw" : "-150vw";

  return (
    <AnimatePresence>
      {active ? (
        <div
          key={pendingLocale}
          className="pointer-events-auto fixed inset-0 z-[200] overflow-hidden bg-carbon-950"
          role="presentation"
          aria-hidden
        >
          {/* Solid base so nothing from the site peeks through gaps */}
          <div className="absolute inset-0 bg-carbon-950" />

          <motion.div
            className="absolute inset-y-0 flex w-[150vw] items-stretch will-change-transform"
            initial={{ x: start }}
            animate={{
              x: phase === "exit" ? end : covered,
            }}
            transition={
              phase === "exit"
                ? { duration: EXIT_MS / 1000, ease: [0.4, 0, 0.2, 1] }
                : phase === "hold"
                  ? { duration: 0 }
                  : { duration: ENTER_MS / 1000, ease: [0.33, 0, 0.2, 1] }
            }
          >
            {goRight ? (
              <>
                <Curtain />
                <CarSlot>
                  <LocaleCar className="w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]" />
                </CarSlot>
              </>
            ) : (
              <>
                <CarSlot>
                  <LocaleCar
                    mirrored
                    className="w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                  />
                </CarSlot>
                <Curtain reverse />
              </>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function Curtain({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="relative h-full min-w-0 flex-[1_1_110vw] bg-carbon-950">
      <div className="brand-bar absolute inset-x-0 top-0" />
      <div
        className={`absolute inset-0 ${
          reverse
            ? "bg-[linear-gradient(270deg,rgba(49,39,131,0.4),transparent_45%,rgba(230,0,126,0.22))]"
            : "bg-[linear-gradient(90deg,rgba(49,39,131,0.4),transparent_45%,rgba(230,0,126,0.22))]"
        }`}
      />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="flex max-w-[min(92vw,56rem)] flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <img
            src={assetUrl("/brand/mark.png")}
            alt=""
            width={220}
            height={220}
            className="h-[clamp(7rem,18vw,13rem)] w-[clamp(7rem,18vw,13rem)] object-contain"
          />
          <div className="flex flex-col items-center leading-none sm:items-start">
            <span className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold tracking-[0.03em] text-white">
              STEM Racing
            </span>
            <span className="mt-3 font-display text-[clamp(1.15rem,3.2vw,2.35rem)] font-semibold tracking-[0.28em] text-brand-gold">
              Spain
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CarSlot({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 flex w-[min(78vw,38rem)] shrink-0 items-center justify-center self-center sm:w-[min(62vw,42rem)]">
      {children}
    </div>
  );
}
