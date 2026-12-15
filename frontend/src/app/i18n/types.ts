export type Locale = "es" | "en";

export const LOCALES: readonly Locale[] = ["es", "en"] as const;

export const LOCALE_LABEL: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};
