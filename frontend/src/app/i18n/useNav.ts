import { useMemo } from "react";
import type { NavItem } from "../config/site";
import { aboutNavPath, navStructure } from "../config/site";
import { useLocale } from "./LocaleProvider";
import { getUi } from "./ui";

export function useNav() {
  const { locale } = useLocale();
  const ui = getUi(locale);

  const aboutNav = useMemo(
    () => ({ label: ui.nav.about, to: aboutNavPath }),
    [ui.nav.about],
  );

  const primaryNav = useMemo<NavItem[]>(
    () =>
      navStructure.map((item) => ({
        label: ui.nav[item.labelKey],
        to: item.to,
        children: item.children?.map((child) => ({
          label: ui.nav[child.labelKey],
          to: child.to,
        })),
      })),
    [ui.nav],
  );

  return { aboutNav, primaryNav, ui };
}
