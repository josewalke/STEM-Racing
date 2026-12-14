import { Link } from "react-router";
import { BrandMark } from "./BrandMark";
import { site } from "../config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-carbon-900">
      <div className="brand-bar" />
      <div className="edge grid gap-10 py-14 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5">
          <BrandMark />
          <p className="max-w-md text-sm leading-relaxed text-carbon-400">
            Organizado por {site.organizer}. Compite a escala. Piensa como una escudería.
            Conecta ingeniería, marketing y motorsport.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-display text-sm tracking-[0.18em] text-brand-gold">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm text-carbon-200">
              <li>
                <a className="hover:text-brand-gold" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="hover:text-brand-gold" href={site.phoneHref}>
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm tracking-[0.18em] text-brand-magenta">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-carbon-200">
              <li>
                <Link className="hover:text-brand-gold" to="/aviso-legal">
                  Aviso legal
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand-gold" to="/privacidad">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand-gold" to="/cookies">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="edge flex flex-col gap-2 py-5 text-xs text-carbon-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© STEM Racing Spain. Todos los derechos reservados.</p>
          <p>{site.organizer}</p>
        </div>
      </div>
    </footer>
  );
}
