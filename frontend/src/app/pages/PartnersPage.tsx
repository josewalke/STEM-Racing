import { PageHero } from "../components/PageHero";
import { partnerGroups } from "../data/partners";
import { site } from "../config/site";
import "../components/partners.css";

export function PartnersPage() {
  return (
    <>
      <PageHero title="Partners y colaboradores"
        summary="Desde los primeros diseños en el aula hasta la final en pista, estas entidades acompañan a los equipos de STEM Racing Spain." />
      <div className="partner-directory">
        {/* Aclarar solo la tinta casi negra sin invertir los colores de la marca. */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="partner-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="
              0 0 0 0 1
              0 0 0 0 1
              0 0 0 0 1
              -1 -1 -1 0 1.22" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        </svg>
        <nav className="edge flex flex-wrap gap-x-6 border-b border-white/15 py-4" aria-label="Grupos de partners">
          {partnerGroups.map(group => (
            <a key={group.id} href={`#${group.id}`} className="py-2 font-display text-lg font-semibold tracking-wide">
              {group.title}
            </a>
          ))}
        </nav>
        {partnerGroups.map(group => (
          <section className="edge border-b border-white/15 py-10 md:py-14" key={group.id} id={group.id}>
            <h2 className="font-display text-3xl font-bold md:text-4xl">{group.title}</h2>
            <ul className="partner-grid mt-7" data-group={group.id}>
              {group.items.map(item => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="partner-link">
                    <div className={item.wide ? "partner-mark wide" : "partner-mark"}>
                      <img src={item.logo} alt="" width="300" height="300" loading="lazy" />
                    </div>
                    <h3 className="flex items-baseline justify-between gap-3 font-display text-2xl font-bold tracking-wide">
                      {item.name}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (abre en otra pestaña)</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-carbon-200">{item.description}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="edge flex flex-wrap items-center justify-between gap-6 py-14">
        <div>
          <h2 className="font-display text-4xl font-bold">¿Quieres ser partner?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-carbon-200">
            Cuéntanos cómo te gustaría contribuir a la competición con formación, equipamiento, espacios o patrocinio.
          </p>
        </div>
        <a className="btn-brand inline-flex px-6 py-4 font-bold"
          href={`mailto:${site.email}?subject=Colaborar%20con%20STEM%20Racing%20Spain`}>
          Quiero ser partner →
        </a>
      </section>
    </>
  );
}
