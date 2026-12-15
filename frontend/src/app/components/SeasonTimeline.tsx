import { useRef } from "react";
import { useInView } from "motion/react";
import { useLocale } from "../i18n/LocaleProvider";

const stagesByLocale = {
  es: [
    ["Marzo", "Jornadas de pruebas"],
    ["Abril y mayo", "Finales regionales"],
    ["15–17 de junio", "Finales nacionales en Madrid"],
  ],
  en: [
    ["March", "Test days"],
    ["April & May", "Regional finals"],
    ["15–17 June", "National finals in Madrid"],
  ],
} as const;

export function SeasonTimeline() {
  const { locale } = useLocale();
  const stages = stagesByLocale[locale];
  const timeline = useRef<HTMLOListElement>(null);
  const started = useInView(timeline, { once: true, amount: 0.35 });

  return (
    <ol ref={timeline} data-started={started} className="season-track mt-10 grid md:grid-cols-3">
      {stages.map(([date, name]) => (
        <li key={date}>
          <p className="font-display text-3xl font-bold text-brand-gold">{date}</p>
          <p className="mt-1 text-sm text-white">{name}</p>
        </li>
      ))}
      <li aria-hidden="true" className="season-car">
        <span>
        <svg viewBox="0 0 74 34" width="74" height="34" fill="none">
          <path stroke="#ffb400" d="M17 7h8m-8 20h8M49 8l8 7m-8 11 8-7" />
          <path fill="#161519" stroke="#887988" d="M11 3h12v8H11zM11 23h12v8H11zM50 4h11v7H50zM50 23h11v7H50z"/>
          <path fill="#ec007a" d="M4 5h6v24H4zM10 15l21-7h11l5 5 21 3v2l-21 3-5 5H31l-21-7z"/>
          <path fill="#ffc328" d="M64 4h5l3 13-3 13h-5l2-13zM10 16h24v2H10z"/>
          <path fill="#161519" stroke="white" d="M36 17q8-10 10 0-2 10-10 0Z"/>
        </svg>
        </span>
      </li>
    </ol>
  );
}
