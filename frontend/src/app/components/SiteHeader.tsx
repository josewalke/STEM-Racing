import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandMark } from "./BrandMark";
import { LanguageSwitch } from "./LanguageSwitch";
import type { NavItem } from "../config/site";
import { useNav } from "../i18n/useNav";

const navLinkBase =
  "inline-flex h-11 items-center whitespace-nowrap px-2 font-display text-[0.9rem] font-bold tracking-[0.08em] transition-colors lg:px-2.5 lg:text-[0.95rem] xl:px-3 xl:text-[1rem]";

function DesktopItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const location = useLocation();
  const hasChildren = Boolean(item.children?.length);
  const childActive = item.children?.some((c) => location.pathname.startsWith(c.to)) ?? false;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        ref.current?.querySelector("button")?.focus();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!hasChildren) {
    return (
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          [navLinkBase, isActive ? "text-brand-gold" : "text-white hover:text-brand-gold"].join(
            " ",
          )
        }
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={[
          navLinkBase,
          "gap-1.5",
          open || childActive ? "text-brand-gold" : "text-white hover:text-brand-gold",
        ].join(" ")}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <svg
          width="12"
          height="8"
          viewBox="0 0 10 6"
          className={`opacity-80 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </button>
      {open ? (
        <div
          id={menuId}
          className="absolute left-0 top-full z-50 min-w-[14rem] border border-line bg-carbon-900 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
        >
          {item.children!.map((child) => (
            <Link
              key={child.to}
              to={child.to}
              className="block whitespace-nowrap px-4 py-3 text-base text-white/90 transition-colors hover:bg-white/5 hover:text-brand-gold"
              onClick={() => setOpen(false)}
            >
              {child.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { aboutNav, primaryNav, ui } = useNav();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-black/95 backdrop-blur-xl">
      <div className="edge flex h-[5.25rem] items-center gap-3 lg:gap-5">
        <Link
          to="/"
          aria-label={ui.nav.homeAria}
          className="shrink-0"
          onClick={() => setOpen(false)}
        >
          <BrandMark />
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-end gap-0.5 lg:flex"
          aria-label={ui.nav.main}
        >
          <NavLink
            to={aboutNav.to}
            className={({ isActive }) =>
              [navLinkBase, isActive ? "text-brand-gold" : "text-white hover:text-brand-gold"].join(
                " ",
              )
            }
          >
            {aboutNav.label}
          </NavLink>
          {primaryNav.map((item) => (
            <DesktopItem key={item.label} item={item} />
          ))}
          <span className="mx-2 hidden h-5 w-px bg-white/20 xl:mx-3 xl:block" aria-hidden />
          <LanguageSwitch className="hidden xl:inline-flex" />
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-2">
          <LanguageSwitch className="xl:hidden" />
          <Link
            to="/competicion/inscribete"
            className="btn-brand inline-flex items-center px-3.5 py-2.5 font-display text-[0.85rem] font-bold tracking-[0.1em] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:px-5 sm:py-3 sm:text-[0.95rem]"
            onClick={() => setOpen(false)}
          >
            {ui.nav.cta}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-white lg:hidden"
            aria-expanded={open}
            ref={toggle}
            aria-controls={open ? "mobile-nav" : undefined}
            aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{ui.nav.menu}</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden>
              <span
                className={`h-px bg-current transition ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span className={`h-px bg-current transition ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-px bg-current transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="absolute inset-x-0 top-full border-t border-line bg-carbon-900 lg:hidden">
          <nav
            className="edge flex max-h-[min(70vh,32rem)] flex-col overflow-y-auto py-3"
            aria-label={ui.nav.mobile}
          >
            <Link
              to={aboutNav.to}
              className="border-b border-line/50 py-3.5 font-display text-lg tracking-[0.1em] text-white hover:text-brand-gold"
              onClick={() => setOpen(false)}
            >
              {aboutNav.label}
            </Link>
            {primaryNav.map((item) => (
              <div key={item.label} className="border-b border-line/50 py-2">
                <Link
                  to={item.to}
                  className="block py-2.5 font-display text-lg tracking-[0.1em] text-white hover:text-brand-gold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children?.length ? (
                  <div className="mb-2 ml-3 flex flex-col gap-1 border-l border-line pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="py-2 text-base text-white/75 hover:text-brand-gold"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <LanguageSwitch variant="menu" className="mt-2 pb-2" />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
