import { Link } from "react-router";

type PlaceholderPageProps = {
  title: string;
  summary: string;
};

export function PlaceholderPage({ title, summary }: PlaceholderPageProps) {
  return (
    <section className="edge py-20 md:py-28">
      <p className="font-display text-sm tracking-[0.28em] text-brand-magenta">STEM Racing Spain</p>
      <h1 className="mt-3 font-display text-5xl font-bold leading-none text-white md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-carbon-200">{summary}</p>
      <Link
        to="/"
        className="mt-10 inline-flex border border-line px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-gold hover:text-brand-gold"
      >
        Volver al inicio
      </Link>
    </section>
  );
}
