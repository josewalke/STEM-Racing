import { Link } from "react-router";
import { partnerGroups } from "../data/partners";
import "./partners.css";

const featured = partnerGroups.flatMap(group => group.items.filter(item => item.featured));

export function PartnerStrip() {
  return (
    <section className="partner-strip bg-black py-8" aria-labelledby="partners-title">
      <div className="edge flex flex-wrap items-center justify-between gap-3">
        <h2 id="partners-title" className="font-display text-xl font-bold tracking-wider">
          Partners y colaboradores
        </h2>
        <Link to="/partners" className="py-2 text-sm font-semibold text-brand-gold hover:underline">
          Conoce a nuestros partners →
        </Link>
      </div>
      <div className="partner-window">
        <div className="partner-belt">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {featured.map(item => (
                <li key={item.name} className={item.wide ? "wide" : undefined}>
                  <img loading="lazy" src={item.logo} alt={item.name} width="300" height="300" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
