import { TrackBackdrop } from "./TrackBackdrop";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  summary: string;
  image?: string;
};

export function PageHero({ eyebrow, title, summary, image }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {image ? (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/75" />
        </>
      ) : (
        <div className="absolute inset-0 bg-carbon-900" />
      )}
      {!image && <TrackBackdrop />}
      <div className="brand-bar relative" />
      <div className="edge relative py-9 md:py-14">
        {eyebrow ? (
          <p className="font-display text-sm tracking-[0.28em] text-brand-gold">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-4xl font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
          {summary}
        </p>
      </div>
    </section>
  );
}
