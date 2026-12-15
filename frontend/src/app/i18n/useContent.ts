import * as contentEs from "../data/content";
import * as contentEn from "../data/content.en";
import { useLocale } from "./LocaleProvider";

export function useContent() {
  const { locale } = useLocale();
  return locale === "en" ? contentEn : contentEs;
}
