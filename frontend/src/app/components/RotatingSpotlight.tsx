import { Link } from "react-router";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { assetUrl } from "../lib/asset";

type RotatingSpotlightProps = {
  to: string;
  eyebrow: string;
  title: string;
  images: readonly string[];
  /** Intervalo entre fotos (ms). */
  intervalMs?: number;
  /** Desfase inicial para no sincronizar varias tarjetas. */
  offsetMs?: number;
  eyebrowClassName?: string;
  objectPosition?: string;
};

export function RotatingSpotlight({
  to,
  eyebrow,
  title,
  images,
  intervalMs = 4500,
  offsetMs = 0,
  eyebrowClassName = "text-brand-gold",
  objectPosition = "center",
}: RotatingSpotlightProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const sources = images.map((path) => assetUrl(path));

  useEffect(() => {
    if (reduceMotion || sources.length < 2) return;

    let intervalId: number | undefined;
    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setIndex((current) => (current + 1) % sources.length);
      }, intervalMs);
    }, offsetMs);

    return () => {
      window.clearTimeout(startId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [intervalMs, offsetMs, reduceMotion, sources.length]);

  return (
    <Link
      to={to}
      className="group relative min-h-[320px] overflow-hidden border border-line"
    >
      {sources.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition }}
          aria-hidden={i !== index}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className={`font-display text-xs tracking-[0.25em] ${eyebrowClassName}`}>{eyebrow}</p>
        <h3 className="mt-2 font-display text-3xl font-bold text-white">{title}</h3>
      </div>
    </Link>
  );
}
