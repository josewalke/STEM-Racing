import { Link } from "react-router";
import { BrandMark } from "./BrandMark";
import { LanguageSwitch } from "./LanguageSwitch";
import { site } from "../config/site";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

export function SiteFooter() {
  const { locale } = useLocale();
  const ui = getUi(locale);

  return (
    <footer className="mt-auto border-t border-line bg-carbon-900">
      <div className="brand-bar" />
      <div className="edge grid gap-10 py-14 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5">
          <BrandMark />
          <p className="max-w-md text-sm leading-relaxed text-carbon-400">{ui.footer.blurb}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-display text-sm tracking-[0.18em] text-brand-gold">{ui.footer.contact}</p>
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
            <p className="font-display text-sm tracking-[0.18em] text-brand-magenta">{ui.footer.legal}</p>
            <ul className="mt-3 space-y-2 text-sm text-carbon-200">
              <li>
                <Link className="hover:text-brand-gold" to="/aviso-legal">
                  {ui.footer.legalNotice}
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand-gold" to="/privacidad">
                  {ui.footer.privacy}
                </Link>
              </li>
              <li>
                <Link className="hover:text-brand-gold" to="/cookies">
                  {ui.footer.cookies}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="edge flex flex-col gap-3 py-5 text-xs text-carbon-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{ui.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <LanguageSwitch variant="footer" />
            <p>{site.organizer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
