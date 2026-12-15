import { useRef, useState } from "react";
import { Link } from "react-router";
import { TrackBackdrop } from "../components/TrackBackdrop";
import { useContent } from "../i18n/useContent";
import "./embajadores.css";

export function EmbajadoresPage() {
  const { embajadores } = useContent();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const person = embajadores[index];

  function openProfile(i: number, card: HTMLButtonElement) {
    const panel = dialog.current;
    if (!panel) return;
    const rect = card.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    panel.style.transformOrigin = `${100 * x}% ${100 * y}%`;
    setDirection(0);
    setIndex(i);
    panel.showModal();
    panel.scrollTop = 0;
  }

  function step(direction: number) {
    setDirection(direction);
    setIndex(i => (i + direction + embajadores.length) % embajadores.length);
    dialog.current?.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <section className="ambassadors">
      <div className="brand-bar" />
      <div className="relative isolate overflow-hidden">
        <TrackBackdrop />
        <div className="edge relative py-9 md:py-12" data-enter>
          <p className="font-display text-sm tracking-[0.22em] text-brand-gold">STEM Racing Spain</p>
          <h1 className="mt-2 font-display text-[clamp(2.6rem,7.2vw,7.5rem)] font-extrabold leading-none">
            Embajadores
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-carbon-200">
            Del taller del instituto a los circuitos de Fórmula 1. Conoce a quienes diseñan los coches, dirigen las carreras y dan voz a sus equipos.
          </p>
        </div>
      </div>
      <div className="edge">
        <ul className="ambassador-lineup race-grid">
          {embajadores.map((member, i) => (
            <li key={member.name}>
              <button type="button" className="ambassador" aria-haspopup="dialog"
                aria-label={`Ver trayectoria de ${member.name}, ${member.area}`}
                onClick={event => openProfile(i, event.currentTarget)}>
                <img src={member.image} width="230" height="295" alt="" />
                <span className="ambassador-copy">
                  <span className="font-display text-brand-gold">{member.area}</span>
                  <span className="font-display font-bold">{member.name}</span>
                </span>
                <span className="ambassador-open" aria-hidden="true">+</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-5 py-9">
          <p className="font-display text-2xl font-bold md:text-3xl">¿Qué papel tendrías en una escudería?</p>
          <Link className="btn-brand px-5 py-3 text-sm font-bold" to="/competicion/desafio">Descubre el desafío →</Link>
        </div>
      </div>
      <dialog ref={dialog} className="ambassador-dialog" aria-labelledby="ambassador-name"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div>
          <div className="ambassador-controls">
            <span className="font-display tracking-widest text-brand-gold">Embajadores · {index + 1} / {embajadores.length}</span>
            <button type="button" aria-label="Cerrar perfil" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div className="ambassador-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${(index + 1) / embajadores.length})` }} />
          </div>
          <div className="ambassador-stage" aria-live="polite" aria-atomic="true">
            <article key={person.name} data-direction={direction} className="ambassador-story">
              <img src={person.image} width="230" height="295" alt="" />
              <div>
                <h2 id="ambassador-name" className="font-display text-4xl font-bold leading-none md:text-5xl">{person.name}</h2>
                <p className="mt-3 font-semibold text-brand-gold">{person.role}</p>
              </div>
              <div className="space-y-4 leading-relaxed text-carbon-200">
                <p>{person.bio}</p>
                <p>{person.story}</p>
              </div>
            </article>
          </div>
          <div className="ambassador-controls">
            <button type="button" onClick={() => step(-1)}><span aria-hidden="true">←</span> Anterior</button>
            <button type="button" onClick={() => step(1)}>Siguiente <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
