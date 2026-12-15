import { ScrollRail } from "../components/ScrollRail";
import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { LocaleWipe } from "../components/LocaleWipe";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const { locale } = useLocale();
  const ui = getUi(locale);
  const main = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const title = main.current?.querySelector("h1")?.textContent;
    document.title = pathname === "/" || !title ? "STEM Racing Spain" : title + " · STEM Racing Spain";
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    } else if (document.activeElement !== document.body) {
      main.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash, locale]);

  return (
    <div className="flex min-h-screen flex-col">
      <a className="sr-only focus:not-sr-only focus:bg-black focus:p-4" href="#contenido">
        {ui.skip}
      </a>
      <SiteHeader />
      <main ref={main} id="contenido" tabIndex={-1} className="flex-1 outline-none">
        <div key={pathname} className="route-content"><Outlet /></div>
      </main>
      <SiteFooter />
      <ScrollRail />
      <LocaleWipe />
    </div>
  );
}
