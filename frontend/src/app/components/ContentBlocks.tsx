import type { ReactNode } from "react";
import { Link } from "react-router";

export function Section({
  title,
  children,
  eyebrow,
}: {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <section className="edge py-8 md:py-10">
      {eyebrow ? (
        <p className="font-display text-sm tracking-[0.28em] text-brand-magenta">{eyebrow}</p>
      ) : null}
      {title ? (
        <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">{title}</h2>
      ) : null}
      <div className={title || eyebrow ? "mt-5" : undefined}>{children}</div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-4 text-base leading-relaxed text-white/85">{children}</div>;
}

export function CardGrid({
  items,
}: {
  items: { title: string; body: string; meta?: string }[];
}) {
  return (
    <div className="race-grid grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title + item.body}
          className="border border-line bg-carbon-900/80 p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand-magenta/50"
        >
          {item.meta ? (
            <p className="font-display text-xs tracking-[0.2em] text-brand-gold">{item.meta}</p>
          ) : null}
          <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function LinkList({
  items,
}: {
  items: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <ul className="resource-list divide-y divide-line border border-line">
      {items.map((item) => (
        <li key={item.href + item.label}>
          {item.external || item.href.startsWith("http") || item.href.startsWith("mailto:") ? (
            <a
              href={item.href}
              download={item.href.startsWith("/recursos/") || undefined}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center justify-between gap-4 px-4 py-4 text-sm text-white transition-colors hover:bg-white/5 hover:text-brand-gold md:text-base"
            >
              <span>{item.label}</span>
              <span aria-hidden className="text-brand-gold">
                {item.href.startsWith("/recursos/") ? item.href.split(".").pop()?.toUpperCase() + " ↓" : "↗"}
              </span>
            </a>
          ) : (
            <Link
              to={item.href}
              className="flex items-center justify-between gap-4 px-4 py-4 text-sm text-white transition-colors hover:bg-white/5 hover:text-brand-gold md:text-base"
            >
              <span>{item.label}</span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
